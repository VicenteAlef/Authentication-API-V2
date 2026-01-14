import User from "./User.js";
import EmailVerification from "./EmailVerification.js";

User.hasOne(EmailVerification, { onDelete: "CASCADE" });
EmailVerification.belongsTo(User);

export { User, EmailVerification };
