# Mini Lead Management System

A full-stack Lead Management App built with **React**, **Material UI**, **Node.js**, **Express**, and **MongoDB**.  
Features:

- User registration and login with JWT authentication
- Add, edit, delete, and view leads
- Field validation and inline errors
- Success/error notifications with toast
- Loading spinners for API calls

---

## Technologies Used

- **Frontend:** React.js, Material UI, Axios, React Router DOM
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT
- **State Management:** Zustand (or Context API)
- **Notifications:** Material UI Snackbar / Toast

---

## Setup Instructions

1. Clone Code

git clone https://github.com/Akshay3102/leadmanagementsystem.git
cd Mini Lead Management System

2. Backend Setup
   cd Backend
   npm install

   Create a .env file in backend/:

    MONGO_URI=mongodb://localhost:27017/leads
    JWT_SECRET=secret123
  Run backend:
  npm run dev 

3. Frontend Setup

cd ../frontend
npm install

Run frontend:
npm run dev 
