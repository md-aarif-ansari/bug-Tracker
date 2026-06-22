# 🐛 Bug Tracker – Jira-like Issue Management System

An enterprise-grade Issue Tracking System built using **Java 17, Spring Boot, and React.js** that allows teams to manage projects, track issues, and collaborate efficiently using a Kanban workflow.

----

## 🎯 Project Overview

This project simulates a real-world **Jira-like issue tracking system** where teams can:

- Create and manage projects
- Add team members with role-based access
- Create, assign, and track issues
- Use Kanban board workflow (To Do → In Progress → Done)
- Add comments to tickets
- Filter and search issues
- Secure APIs using JWT authentication

---

## 🧰 Tech Stack

### 🔹 Frontend
- React.js
- Tailwind CSS
- React Router
- Axios
- Drag & Drop (dnd-kit / react-beautiful-dnd)

### 🔸 Backend
- Java 17+
- Spring Boot
- Spring Security + JWT
- Hibernate / JPA
- PostgreSQL / MySQL
- Maven

### 🔐 Security
- Role-Based Access Control (Admin, Manager, Developer)
- JWT Authentication & Authorization

### 📦 Optional Enhancements
- Swagger (OpenAPI Documentation)
- File Upload (Multipart)
- WebSocket (Real-time updates)

---

## ⚙️ Core Features

- 🔐 User Authentication (JWT)
- 📁 Project Creation & Team Management
- 🐞 Issue / Bug Creation & Assignment
- 📌 Kanban Board Workflow
- 💬 Ticket Comment System
- 🔍 Filters & Search Functionality
- ✏️ Edit / Delete with Authorization
- 📷 Screenshot Upload (Optional)

---

## 📊 System Architecture

- RESTful API Design
- Secure Authentication Layer
- Layered Backend Architecture (Controller → Service → Repository)
- Relational Database with Entity Relationships
- Role-Based Authorization

---

## 🚀 Getting Started

### 1️⃣ Clone Repository

- git clone https://github.com/your-username/Bug_Tracker.git

### 2️⃣ Backend Setup
- cd backend
- mvn clean install
- mvn spring-boot:run

### 3️⃣ Frontend Setup
- cd frontend
- npm install
- npm run dev
