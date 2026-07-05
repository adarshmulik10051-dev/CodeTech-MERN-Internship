# 💰 Expense Tracker Dashboard

Week 1 project — CodeTech MERN Internship (4 Week Roadmap).

A full-stack MERN application to track income and expenses with JWT authentication,
category management, a visual dashboard, and complete transaction history.

## Features
- 🔐 JWT-based authentication (register/login)
- ➕ Add / ✏️ Edit / 🗑️ Delete expenses and income entries
- 🏷️ Custom categories with colors
- 📊 Dashboard with income/expense/balance summary and pie chart breakdown
- 📜 Transaction history with filters (category, type, date range)

## Tech Stack
- **Frontend:** React, React Router, Axios, Recharts
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** JSON Web Tokens (JWT), bcrypt password hashing

## Project Structure
```
expense-tracker/
├── backend/
│   ├── config/db.js
│   ├── models/          # User, Category, Expense
│   ├── routes/          # auth, categories, expenses
│   ├── middleware/auth.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.js
    │   ├── components/  # Navbar, ProtectedRoute
    │   ├── pages/        # Login, Register, Dashboard, Expenses, Categories, History
    │   ├── App.js
    │   └── index.js
    └── .env.example
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env with your MongoDB URI and a JWT secret
npm run dev
```
Server runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```
App runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint                 | Description                     |
|--------|---------------------------|----------------------------------|
| POST   | /api/auth/register        | Register a new user             |
| POST   | /api/auth/login           | Login and receive JWT           |
| GET    | /api/auth/profile         | Get logged-in user (protected)  |
| GET    | /api/categories            | List categories                 |
| POST   | /api/categories            | Create category                 |
| PUT    | /api/categories/:id        | Update category                 |
| DELETE | /api/categories/:id        | Delete category                 |
| GET    | /api/expenses               | List expenses (supports filters)|
| GET    | /api/expenses/summary       | Dashboard summary + chart data  |
| POST   | /api/expenses               | Add expense/income               |
| PUT    | /api/expenses/:id           | Update expense/income            |
| DELETE | /api/expenses/:id           | Delete expense/income            |

All `/api/categories` and `/api/expenses` routes require a Bearer token from login/register.

## Next Steps
This is Week 1 of the CodeTech MERN Internship roadmap. Week 2 builds on this
with a Medium-level E-Commerce Storefront project.
