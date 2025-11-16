# 🚀 MERN Todo App — Clean & Minimal

> A simple, secure and well-structured **MERN** (MongoDB, Express, React, Node) Todo/Tasks app built with learning-first, production-minded patterns — JWT auth, protected routes, clean folder structure, and easy deployability.

---

## 🔖 Quick overview
This project is a full-stack MERN application for managing tasks (create, read, update, delete) with user authentication (register/login).  
It’s designed to be:

- **Beginner-friendly yet production-minded** — clear file structure and simple patterns.
- **Secure** — passwords hashed with bcrypt, JWT-based auth, protected routes.
- **Easily deployable** — backend + frontend can be deployed separately (e.g., Vercel/Netlify + Railway/Render).
- **Extendable** — ready for features like pagination, filtering, cloud uploads, and analytics.

---

## 🧰 Tech Stack
- **Frontend:** React (Vite) + React Router + Context API  
- **Backend:** Node.js + Express  
- **Database:** MongoDB (Mongoose)  
- **Auth:** JWT + bcrypt  
- **HTTP client (frontend):** axios  
- **Dev tooling:** nodemon (dev), dotenv, cors

---

## 🏆 Industry-Standard Practices Followed

> Below is a detailed breakdown of exactly how this project follows real-world engineering standards used in professional MERN applications. This section not only improves professionalism for recruiters, but also shows that you truly understand clean architecture, security, scalability, and best practices


- **🔐 1. Security Best Practices** 
- **📦 2. Clean Folder Structure (Scalable Architecture)** 
- **📁 3. Consistent Naming Conventions** 
- **🚀 4. Modern React Patterns** 
- **🧹 5. Code Cleanliness & Maintainability** 
- **⚙️ 7. Environment Configuration** 
- **🌐 8. CORS + JSON Middleware Setup** 


---

## 📁 Project structure (recommended)

- **repo-root/**
- **├─ client/ # React frontend (Vite)**
- **│ ├─ src/**
- **│ │ ├─ components/**
- **│ │ ├─ contexts/**
- **│ │ ├─ pages/**
- **│ └─ package.json**
- **├─ server/ # Express backend**
- **│ ├─ config/**
- **│ │ └─ db.js**
- **│ ├─ middleware/**
- **│ │ └─ auth.middleware.js**
- **│ ├─ models/**
- **│ │ ├─ user.model.js**
- **│ │ └─ task.model.js**
- **│ ├─ routes/**
- **│ │ ├─ auth.route.js**
- **│ │ └─ tasks.route.js**
- **│ ├─ server.js**
- **│ └─ package.json**
- **├─ .gitignore**
- **└─ README.md**
