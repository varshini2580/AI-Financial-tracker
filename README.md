#  AI Financial Tracker

An AI-powered personal finance management web application that helps users track income and expenses, manage budgets, monitor financial goals, automate recurring transactions, split expenses, and receive personalized AI-driven financial insights.

---

##  Live Demo

### Frontend
https://ai-financial-tracker-xi.vercel.app

### Backend API
https://ai-financial-tracker-cuq5.onrender.com

### Live Link 
https://ai-financial-tracker-xi.vercel.app/

---

##  Features

###  User Authentication
- User Registration
- Secure Login using JWT
- Password Hashing with bcrypt
- Protected Routes

###  Transaction Management
- Add Income
- Add Expenses
- Edit Transactions
- Delete Transactions
- AI-powered Expense Categorization
- Category-wise Expense Tracking

###  Dashboard
- Total Income
- Total Expenses
- Savings Rate
- Budget Overview
- Recent Transactions
- Monthly Financial Summary

###  AI Financial Insights
- Financial Health Score
- Executive Summary
- Budget Analysis
- Savings Advice
- Investment Suggestions
- Spending Pattern Analysis
- Financial Recommendations
- Risk Assessment
- Next Month Goals
- Motivational Financial Tips

###  Goal Management
- Create Savings Goals
- Track Goal Progress
- Goal Completion Status
- Deadline Tracking

###  Budget Management
- Monthly Budget
- Remaining Budget
- Budget Utilization
- Category Limits

###  Recurring Transactions
- Daily
- Weekly
- Monthly
- Yearly
- Automatic Next Occurrence Tracking

###  Expense Splitting
- Split Bills
- Pending Requests
- Settlement Tracking

###  Reports & Analytics
- Expense Distribution
- Income vs Expense Analysis
- Spending Trends
- Financial Reports

###  Gamification
- Login Streaks
- Achievement Badges
- User Progress Tracking

---

#  Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React Icons

## Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt.js
- CORS

## AI
- Google Gemini API

## Deployment
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

#  Project Structure

```
AI-Financial-tracker
│
├── backend
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── server.js
│   └── package.json
│
├── frontend
│   └── expense-tracker
│       ├── src
│       │   ├── assets
│       │   ├── components
│       │   ├── context
│       │   ├── pages
│       │   ├── utils
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       ├── package.json
│       └── vite.config.js
│
└── README.md
```

---

#  Database Models

- User
- Transaction
- Budget
- Goal
- RecurringTransaction
- SplitRequest

---

# 🔌 API Endpoints

## Authentication

```
POST /api/auth/signup
POST /api/auth/login
```

## Dashboard

```
GET /api/dashboard
```

## Transactions

```
GET    /api/transactions
POST   /api/transactions
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

## Budget

```
GET    /api/budget
POST   /api/budget
PUT    /api/budget/:id
```

## Goals

```
GET    /api/goals
POST   /api/goals
PUT    /api/goals/:id
DELETE /api/goals/:id
```

## Recurring Transactions

```
GET    /api/recurring
POST   /api/recurring
PUT    /api/recurring/:id
DELETE /api/recurring/:id
```

## Expense Splits

```
GET    /api/splits
POST   /api/splits
PUT    /api/splits/:id
```

## Reports

```
GET /api/reports
```

## AI Insights

```
GET /api/insights
```

---

#  AI Workflow

```
User Transactions
        │
        ▼
Financial Data Service
        │
        ▼
Financial Analysis Service
        │
        ▼
Financial Summary Builder
        │
        ▼
Google Gemini API
        │
        ▼
Personalized AI Insights
        │
        ▼
Frontend Dashboard
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/myadamvarshini/AI-Financial-tracker.git

cd AI-Financial-tracker
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:5173
```

Run the backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend/expense-tracker

npm install
```

Create a `.env` file.

```env
VITE_API_BASE_URL=http://localhost:5001
```

Run the frontend:

```bash
npm run dev
```

---

#  Deployment

## Backend (Render)

Environment Variables

```env
PORT=5001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=https://your-vercel-app.vercel.app

```

---

## Frontend (Vercel)

Environment Variable

```env
VITE_API_BASE_URL=https://your-render-app.onrender.com
```

---

# Security Features

- JWT Authentication
- Password Hashing using bcrypt
- Protected API Routes
- Environment Variable Configuration
- MongoDB Atlas Secure Database
- CORS Protection

---

# Screenshots

Add screenshots here after deployment.

- Login Page
- <img width="959" height="415" alt="image" src="https://github.com/user-attachments/assets/e28eeeaa-d846-4721-aa08-503dcd510663" />
- Dashboard
- <img width="959" height="410" alt="image" src="https://github.com/user-attachments/assets/6a6f9f8a-c4af-4c90-b55e-b21bcf89499f" />
- Transactions
- <img width="959" height="391" alt="image" src="https://github.com/user-attachments/assets/a9597bb3-11b5-46cd-9b2d-ac4825d5d609" />
- AI Insights
- <img width="960" height="540" alt="image" src="https://github.com/user-attachments/assets/66ff2592-af15-46b8-8684-e9c2954f90ab" />
- Reports
- <img width="956" height="409" alt="image" src="https://github.com/user-attachments/assets/fd6e0d0a-de5b-4357-9744-fd61fae3c5db" />
- Goals
- <img width="943" height="380" alt="image" src="https://github.com/user-attachments/assets/395b57ac-f568-4e2c-ba2a-0462e4246279" />
- Budget
- <img width="955" height="419" alt="image" src="https://github.com/user-attachments/assets/9578b742-a497-4941-bcfa-8b75155066ca" />
---

# Future Enhancements

- OCR Receipt Scanner
- Voice-based Expense Entry
- UPI Integration
- Bank Account Integration
- Email Notifications
- Shared Family Wallet
- Mobile Application
- Multi-Currency Support
- Predictive Expense Forecasting
- PDF & Excel Report Export

---

# Author

**Varshini Myadam**

GitHub: https://github.com/myadamvarshini

---

#  License

This project is licensed under the **MIT License**.

---

#  Acknowledgements

- React
- Vite
- Express.js
- MongoDB Atlas
- Google Gemini AI
- Tailwind CSS
- Render
- Vercel
- Lucide React
