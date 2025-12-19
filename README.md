# Secure Wallet System

A full-stack wallet application focused on authentication, security, and clean architecture.  
Users can sign up, sign in, view account balances, and transfer money securely between accounts.

This project emphasizes **backend correctness**, **input validation**, and **clear separation of concerns** rather than UI flashiness.

---

## ✨ Features

### Authentication
- User signup and signin
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes using middleware

### Wallet Operations
- View account balance
- Transfer money between users
- Atomic balance updates using MongoDB transactions

### Validation & Security
- Schema-based input validation using Zod
- Early rejection of invalid input
- Centralized validation logic
- Secure handling of secrets via environment variables

### Frontend
- Built with React and Vite
- Clean and minimal UI using Tailwind CSS
- Subtle animations using Framer Motion
- Token-based session handling

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Zod

### Frontend
- React
- Vite
- Tailwind CSS
- Framer Motion
- React Router

---

## 📁 Project Structure

```text
wallet-system/
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── validations/
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── api/
│   │   └── components/
│   └── main.jsx
│
└── README.md
