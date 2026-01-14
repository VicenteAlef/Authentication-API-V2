import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, EmailVerification } from "../models/index.js";
import { generateCode } from "../utils/generateCode.js";
import { transporter } from "../config/mail.js";
import { jwtConfig } from "../config/jwt.js";
import { getEmailTemplate } from "../utils/emailTemplate.js";

export async function signup(req, res) {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashedPassword });

  const code = generateCode();
  const codeHash = await bcrypt.hash(code, 10);

  await EmailVerification.create({
    UserId: user.id,
    codeHash,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  await transporter.sendMail({
    from: "Auth API",
    to: email,
    subject: "Verify your account",
    html: getEmailTemplate(code),
  });

  res.status(201).json({ message: "User created. Check your email." });
}

export async function verifyEmail(req, res) {
  const { email, code } = req.body;

  const user = await User.findOne({ where: { email } });
  const record = await EmailVerification.findOne({
    where: { UserId: user.id },
  });

  if (!record || record.expiresAt < new Date())
    return res.status(400).json({ error: "Code expired" });

  const valid = await bcrypt.compare(code, record.codeHash);
  if (!valid) return res.status(400).json({ error: "Invalid code" });

  user.verified = true;
  await user.save();
  await record.destroy();

  res.json({ message: "Email verified successfully" });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  // Basic validation
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  // Note: You might want to allow login even if verified is false
  // so they can trigger a new code, but keeping your logic:
  if (!user.verified)
    return res.status(401).json({ error: "Account not verified" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  // --- NEW LOGIC STARTS HERE ---

  // 1. Remove any old codes for this user to prevent conflicts
  await EmailVerification.destroy({ where: { UserId: user.id } });

  // 2. Generate new code
  const code = generateCode();
  const codeHash = await bcrypt.hash(code, 10);

  // 3. Save code to database
  await EmailVerification.create({
    UserId: user.id,
    codeHash,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
  });

  // 4. Send email
  await transporter.sendMail({
    from: "Auth API",
    to: email,
    subject: "Login Verification Code",
    html: getEmailTemplate(code),
  });

  // 5. Return success message (NO TOKEN YET)
  res.json({
    message: "Verification code sent to your email",
    userId: user.id,
  });
}

// --- NEW FUNCTION ---
export async function verifyLogin(req, res) {
  const { email, code } = req.body;

  // 1. Find User
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ error: "User not found" });

  // 2. Find Code Record
  const record = await EmailVerification.findOne({
    where: { UserId: user.id },
  });

  // 3. Validate Expiration
  if (!record || record.expiresAt < new Date()) {
    return res.status(400).json({ error: "Code expired or invalid" });
  }

  // 4. Validate Code
  const valid = await bcrypt.compare(code, record.codeHash);
  if (!valid) return res.status(400).json({ error: "Invalid code" });

  // 5. Clean up code (prevent reuse)
  await record.destroy();

  // 6. Issue Token (This is where the user actually gets logged in)
  const token = jwt.sign({ id: user.id }, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn,
  });

  res.json({ token });
}
