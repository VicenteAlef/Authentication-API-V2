# API de Autenticação Node.js (MVC)

Uma **API de autenticação em Node.js com padrão de produção**, implementando o **ciclo completo de autenticação**:

- Cadastro de usuário
- Verificação de e-mail com código de 6 dígitos
- Login seguro com JWT
- Rotas protegidas

O projeto segue a **arquitetura MVC**, utiliza **MySQL + Sequelize** e aplica **boas práticas de segurança do mundo real**.

---

## 🚀 Funcionalidades

- Cadastro com e-mail e senha
- Verificação de e-mail usando um **código seguro de 6 dígitos**
- Hash de senha e código com **bcrypt**
- Autenticação baseada em JWT (stateless)
- Rotas protegidas com middleware
- Banco de dados MySQL com Sequelize ORM
- Separação clara de responsabilidades (MVC)

---

## 🧱 Stack Tecnológica

- Node.js
- Express
- MySQL
- Sequelize
- bcrypt
- JSON Web Token (JWT)
- Nodemailer
- dotenv
- crypto (módulo nativo do Node.js)
- CORS

---

## 📁 Estrutura do Projeto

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

## 📦 Instalação

```bash
npm install
```

### Dependências necessárias

```bash
npm install express mysql2 sequelize cors bcrypt jsonwebtoken dotenv nodemailer
```

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=suasenha
DB_NAME=auth_api

JWT_SECRET=seu_jwt_secret

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=seu@email.com
MAIL_PASS=sua_senha_de_app
```

> ⚠️ Para Gmail, utilize uma **Senha de App**, não a senha normal da conta.

---

## ▶️ Executando o Projeto

```bash
npm run dev
# ou
node src/index.js
```

O servidor será iniciado em:

```
http://localhost:3000
```

---

## 🔄 Fluxo de Autenticação

### 1️⃣ Cadastro

**POST** `/auth/signup`

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```

- Cria o usuário com `verified = false`
- Gera um código de verificação de 6 dígitos
- Envia o código por e-mail

---

### 2️⃣ Verificação de E-mail

**POST** `/auth/verify-email`

```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

- Valida o código
- Ativa a conta
- Remove o registro de verificação

---

### 3️⃣ Login

**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```

Resposta:

```json
{
  "token": "JWT_TOKEN_AQUI"
}
```

---

### 4️⃣ Rota Protegida

**GET** `/api/test`

Headers:

```
Authorization: Bearer JWT_TOKEN_AQUI
```

Resposta:

```json
{
  "message": "Você está autenticado!"
}
```

---

## 🔐 Destaques de Segurança

- Senhas nunca são armazenadas em texto puro
- Códigos de verificação são armazenados com hash
- Verificação de e-mail obrigatória antes do login
- Autenticação stateless com JWT
- Códigos de verificação com expiração
- Uso único do código de verificação

---

## 🧠 Decisões Arquiteturais

- **Padrão MVC** para escalabilidade e manutenção
- **Tabela separada EmailVerification** para não poluir o modelo de usuário
- **crypto.randomInt** para geração segura de códigos
- **bcrypt** utilizado tanto para senhas quanto para códigos

---

## 📌 Possíveis Melhorias

- Reenvio de código de verificação
- Rate limiting (login e verificação)
- Refresh tokens
- Controle de acesso por papéis (RBAC)
- Migração para TypeScript
- Dockerização

---

## 📄 Licença

Este projeto é livre para uso em estudos e portfólio.
