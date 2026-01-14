# 📚 Library Management System  
## Client-Server Architecture (Midterm Bonus)

### Student Information
- **Name:** พิชิรกร ชาติปิระ
- **Student ID:** 67543210004-7
- **Course:** ENGSE207 – Software Architecture
- **Exam Type:** Midterm Bonus (Client-Server Refactoring)

---

## 📌 Project Overview

This project is a refactoring of the **Midterm Individual Exam** from a  
**Layered Architecture (Monolithic)** into a **Client–Server Architecture**.

The goal is to separate **Frontend (Client)** and **Backend (Server)** so that:
- Each part can be developed and deployed independently
- The system can be reused by other clients (Web / Mobile)
- The architecture becomes more scalable and maintainable

---

## 🏗 Architecture Overview

### 🔴 Before: Layered Architecture
- Frontend and Backend tightly coupled
- Single deployment unit
- Difficult to scale and reuse

### 🟢 After: Client–Server Architecture
- **Backend:** REST API (Node.js + Express + SQLite)
- **Frontend:** Web Client (HTML + CSS + JavaScript)
- **Communication:** HTTP + JSON (Fetch API)

---

## 📁 Project Structure

```text
midterm-bonus-67543210004-7/
├── backend/        # REST API Server (VM)
├── frontend/       # Web Client (Local)
├── ARCHITECTURE_COMPARISON.md
└── README.md
