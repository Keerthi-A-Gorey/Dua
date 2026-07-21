# Dua — Smart Health & Medication Intelligence System

> **Care in Every Dose.**

Dua is a full-stack health-tech application that helps users manage medications, track adherence, and gain actionable health insights through an intuitive dashboard. The platform combines automated medication scheduling, adherence analytics, and intelligent risk detection to encourage consistent medication routines.

---

# Features

* JWT-based Authentication & Authorization
* Medication Management
* Automatic Schedule Generation
* One-click Medication Tracking (Taken / Missed)
* Adherence Analytics Dashboard
* Intelligent Risk Detection & Alerts
* Responsive Modern SaaS UI
* Cloud-ready Architecture

---

# Application Preview

## Landing Page

> **Screenshot Placeholder**

```
docs/screenshots/landing.png
```

---

## Login / Signup

> **Screenshot Placeholder**

```
docs/screenshots/login.png
```

---

## Dashboard

> **Screenshot Placeholder**

```
docs/screenshots/dashboard.png
```

---

## Medicines Management

> **Screenshot Placeholder**

```
docs/screenshots/medicines.png
```

---

## Analytics

> **Screenshot Placeholder**

```
docs/screenshots/analytics.png
```

---

# System Architecture

> **Architecture Diagram Placeholder**

```
docs/system-design/system-architecture.png
```

## High-Level Flow

```
                    React Frontend
                           │
                           │ REST API (JWT)
                           ▼
                Express / Node.js Backend
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
 Authentication      Business Logic      Analytics Engine
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                    MongoDB Database
```

---

# Backend Modules

## Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

---

## Medication Engine

* Add Medication
* Update Medication
* Delete Medication
* Automatic Schedule Generation

---

## Schedule Management

* Daily Medication Schedule
* Mark Medication as Taken
* Mark Medication as Missed

---

## Analytics

* Total Doses
* Taken Doses
* Missed Doses
* Adherence Percentage

---

## Risk Detection

* Missed Dose Detection
* Medication Adherence Alerts
* Rule-based Risk Analysis

---

# Tech Stack

### Frontend

* React
* React Router
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* MongoDB
* Mongoose

### Deployment

* MongoDB Atlas
* AWS EC2 *(planned)*
* Vercel *(planned)*

---

# Project Structure

```
dua/

├── dua-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.js
│
├── dua-backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── config/
│   │   └── utils/
│   └── server.js
│
└── README.md
```

---

# Getting Started

## Clone Repository

```bash
git clone <repository-url>
cd dua
```

---

## Backend Setup

```bash
cd dua-backend

npm install

npm run dev
```

---

## Frontend Setup

```bash
cd dua-frontend

npm install

npm start
```

---

## Environment Variables

Backend `.env`

```env
PORT=5000

MONGO_URI=<your_mongodb_uri>

JWT_SECRET=<your_secret>

JWT_EXPIRE=7d
```

---

# 🔗 API Endpoints

| Method | Endpoint                 | Description     |
| ------ | ------------------------ | --------------- |
| POST   | /api/auth/signup         | Register User   |
| POST   | /api/auth/login          | Login           |
| GET    | /api/medicines           | Get Medicines   |
| POST   | /api/medicines           | Add Medicine    |
| DELETE | /api/medicines/:id       | Delete Medicine |
| GET    | /api/schedules           | Get Schedule    |
| PUT    | /api/schedules/:id       | Update Status   |
| GET    | /api/analytics/adherence | Analytics       |
| GET    | /api/risk                | Risk Alerts     |

---

# Security

* JWT Authentication
* Password Hashing (bcrypt)
* Protected API Routes
* Environment Variable Configuration

---

# Future Improvements

* Email & Push Notifications
* AI-powered Medication Recommendations
* OCR Prescription Scanning
* Calendar Integration
* Doctor & Caregiver Portal
* Medication Interaction Checker
* Mobile Application (React Native)

---

# Resume Highlights

* Engineered a full-stack medication management platform with automated scheduling and adherence tracking.
* Implemented secure JWT-based authentication and RESTful APIs for protected user-specific workflows.
* Developed an analytics engine to compute adherence metrics and visualize medication trends.
* Built a modular, production-ready frontend with reusable components and responsive dashboard layouts.
Email: *Add Email*
