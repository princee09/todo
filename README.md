# 📝 Full Stack MERN Todo App

![MERN Stack](https://img.shields.io/badge/MERN-Full%20Stack-blueviolet)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

A robust task management application built with the **MERN stack** (MongoDB, Express, React, Node.js). It features secure user authentication, real-time task management, due dates, and a responsive UI styled with Tailwind CSS.

## ✨ Features

* **🔐 Authentication:** Secure Login & Registration using JWT (JSON Web Tokens).
* **📋 CRUD Operations:** Create, Read, Update, and Delete tasks.
* **📅 Due Dates:** Set and edit due dates for tasks; highlights overdue items.
* **💅 Modern UI:** Clean, responsive interface built with Tailwind CSS.
* **🛡️ Protected Routes:** Backend middleware ensures user data privacy.

---

## 📂 Project Structure

```bash
todo-app/
│
├── backend/                 # Node.js & Express Server
│   ├── models/              # Mongoose Database Schemas (User, Todo)
│   ├── routes/              # API Endpoints (Auth, Todos)
│   ├── middleware/          # Auth Middleware (JWT verification)
│   ├── .env                 # Environment variables (Not uploaded to Git)
│   └── app.js               # Entry point
│
└── frontend/                # React Client
    ├── src/
    │   ├── components/      # Reusable UI (Navbar, TodoForm, etc.)
    │   ├── pages/           # Page Views (Home, Login, Register)
    │   └── App.js           # Main Routing Logic
    └── tailwind.config.js   # Styling Configuration
