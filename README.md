# Node.js Authentication API (MVC)

A production-style **Node.js authentication API** implementing the **full authentication lifecycle**:

- User signup
- Email verification with a 6-digit code
- Secure login with JWT
- Protected routes

The project follows **MVC architecture**, uses **MySQL + Sequelize**, and applies **real-world security best practices**.

---

## 🚀 Features

- Signup with email & password
- Email verification using a **6-digit secure code**
- Password & code hashing with **bcrypt**
- JWT-based authentication (stateless)
- Protected routes with middleware
- MySQL database with Sequelize ORM
- Clean MVC separation

---

## 🧱 Tech Stack

- Node.js
- Express
- MySQL
- Sequelize
- bcrypt
- JSON Web Token (JWT)
- Nodemailer
- dotenv
- crypto (Node.js core module)
- CORS

---

## 📁 Project Structure

```
src/
├── config/
│   ├── database.js
│   ├── jwt.js
│   └── mail.js
├── controllers/
│   ├── authController.js
│   └── testController.js
├── middlewares/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── EmailVerification.js
│   └── index.js
├── routes/
│   ├── authRoutes.js
│   └── testRoutes.js
├── utils/
│   └── generateCode.js
├── app.js
└── index.js
```

---

## 📦 Installation

```bash
npm install
```

### Required dependencies

```bash
npm install express mysql2 sequelize cors bcrypt jsonwebtoken dotenv nodemailer
```

---

## ⚙️ Environment Variables

Create a `.env` file at the project root:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=auth_api

JWT_SECRET=your_jwt_secret

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your@email.com
MAIL_PASS=your_email_app_password
```

> ⚠️ For Gmail, use an **App Password**, not your regular email password.

---

## ▶️ Running the Project

```bash
npm run dev
# or
node src/index.js
```

The server will start on:

```
http://localhost:3000
```

---

## 🔄 Authentication Flow

### 1️⃣ Signup

**POST** `/auth/signup`

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```

- Creates a user with `verified = false`
- Generates a 6-digit verification code
- Sends the code via email

---

### 2️⃣ Verify Email

**POST** `/auth/verify-email`

```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

- Validates the code
- Activates the account
- Deletes the verification record

---

### 3️⃣ Login

**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```

Response:

```json
{
  "token": "JWT_TOKEN_HERE"
}
```

---

### 4️⃣ Protected Route

**GET** `/api/test`

Headers:

```
Authorization: Bearer JWT_TOKEN_HERE
```

Response:

```json
{
  "message": "You are authenticated!"
}
```

---

## 🔐 Security Highlights

- Passwords are never stored in plain text
- Verification codes are hashed
- Email verification enforced before login
- JWT-based stateless authentication
- Expiring verification codes
- One-time verification usage

---

## 🧠 Architectural Decisions

- **MVC pattern** for scalability and maintainability
- **Separate EmailVerification table** to avoid polluting user data
- **crypto.randomInt** for secure verification code generation
- **bcrypt** used for both passwords and verification codes

---

## 📌 Possible Improvements

- Resend verification code
- Rate limiting (login & verification)
- Refresh tokens
- Role-based access control
- TypeScript migration
- Dockerization

---

## 📄 License

This project is free to use for learning and portfolio purposes.
# Authentication-API-V2
