# ♻ Recycling Operations Management System (ROMS)

The **Recycling Operations Management System (ROMS)** is a full-stack application designed to streamline and digitalize the entire recycling workflow — from raw material intake to production and finished product output. It enables real-time tracking, automation, operational transparency, and financial insight through a unified platform.

ROMS improves accuracy, traceability, and efficiency within recycling production environments and supports scalable business growth through analytics-driven decision-making.

---

## 🚀 Key Features

### 🔧 Operations & Production
- Manage raw material intake, suppliers, production batches, and output quantities
- Track inventory across **RAW**, **WIP**, and **FINISHED**
- Real-time monitoring of production stages & workflow status

### 👥 User & Workforce Management
- Custom roles: **SUPERUSER**, **ADMIN**, **MANAGER**, **OPERATOR**
- Superuser-managed onboarding (no public registration)
- Role-based access control for pages & API operations

### 📊 Analytics & Reporting
- Live operational dashboard with KPIs
- Material, production, and usage reports
- Financial visibility & audit trail

### 💰 Cost & Resource Efficiency
- Track material costs and labour usage
- Reduce manual paperwork & calculation errors
- Improve profitability through resource optimization

---

## 🎯 Project Objectives

- Centralized management of **production, labour, inventory, and financials**
- Real-time reporting dashboards for data-driven decision making
- Automation of manual processes to reduce errors and delays
- Enhanced traceability with digital records and audits
- Improved resource utilization and sustainability
- Scalable architecture supporting future expansion

---

## 🧱 Technology Stack

### Backend
- **Django 5**
- **Django REST Framework**
- **PostgreSQL**
- **SimpleJWT** (Access & Refresh Tokens)
- Custom User + Email authentication
- Role-based permissions

### Frontend
- **React + Vite**
- React Router v6
- Axios Interceptors
- Context API authentication state

---
```bash
oms-project/
│
├── roms-backend/ # Django backend API
│ ├── accounts/ # Custom user model & auth endpoints
│ ├── core/ # ROMS domain modules (Suppliers, Batches, Materials, etc.)
│ └── manage.py # Django entry script
│
├── roms-frontend/ # React frontend
│ ├── src/
│ │ ├── pages/ # All UI pages (Dashboard, Materials, Batches, Users, etc.)
│ │ ├── context/ # Auth context (JWT)
│ │ └── api/axios.js # Axios instance with interceptors
│ └── package.json
│
├── venv/ # Virtual environment (ignored in Git)
├── .gitignore # Git ignore rules
└── README.md # Project documentation

```
---

## 🔐 Roles & Permissions

| Role | Permissions |
|-------|------------|
| **SUPERUSER** | Full system control, manage users, system admin |
| **ADMIN** | Manage users, materials, batches, reporting |
| **MANAGER** | Create & update batches, operations management |
| **OPERATOR** | Intake entry, view-only access to other modules |

---

## 🛠 Setup Instructions

### Backend Setup
```bash
cd roms-backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

Frontend Setup
cd roms-frontend
npm install
npm run dev
```

## 🧪 API Endpoints (Examples)

| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/api/auth/token/` | Login with email & password |
| **GET** | `/api/auth/me/` | Fetch logged-in user details |
| **GET** | `/api/core/materials/` | List raw materials |
| **POST** | `/api/core/batches/` | Create production batch (Admin/Manager) |


## 🚀 Future Enhancements

- Advanced real-time dashboards with charts

- Multi-warehouse & multi-location inventory tracking

- Automatic material weighing with IoT integration

- Billing & invoicing system

- Mobile app for operator workflows

## 👤 Author

- Shivkumar Patel
- Full-Stack Developer — Python | Django | React



