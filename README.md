♻ Recycling Operations Management System (ROMS)

The Recycling Operations Management System (ROMS) is a full-stack application designed to streamline and digitalize the entire recycling workflow, from raw material intake to production and finished goods output. It enables real-time tracking, automation, operational control, and financial analysis through a unified platform.

ROMS improves accuracy, transparency, and efficiency within recycling production environments and supports scalable business growth with analytics-driven insights.

🚀 Key Features
🔧 Operations & Production

Manage raw material intake, production batches, and output quantities

Track inventory across RAW, WIP (Work-in-Progress), and FINISHED goods

Enable real-time monitoring of production stages and material flow

👥 User & Workforce Management

Custom roles: SUPERUSER, ADMIN, MANAGER, OPERATOR

Superuser-managed accounts (no public self-registration)

Role-based access control for pages and API operations

📊 Analytics & Reporting

Interactive dashboard for:

Supplier counts

Material inventory

Production statistics

Real-time operational and financial insights

💰 Cost & Resource Control

Track material costs and labour input

Automated records and audit trail for transparency

🎯 Project Objectives

Centralized management of production, labour, and raw materials

Real-time dashboards for operational and financial insights

Automation to reduce manual errors and delays

Enhanced traceability with digital records & audit logs

Improved cost efficiency and resource utilization

Scalable architecture supporting long-term business expansion

🧱 Technology Stack
Backend

Django 5 + Django REST Framework

PostgreSQL

SimpleJWT for secure authentication (Access + Refresh)

Custom User Model with email-based login

Role-based authorization

Frontend

React (Vite)

React Router

Axios (with automatic token refresh interceptor)

Auth Context API for state management

📁 Project Structure
roms-project/
│
├── roms_backend/         # Django API backend
│   ├── accounts/         # Custom user & auth
│   ├── core/             # ROMS domain logic & CRUD
│   └── manage.py
│
├── roms-frontend/        # React frontend application
│   ├── src/
│   │   ├── pages/        # Dashboard, Materials, Batches, Users, etc.
│   │   ├── context/      # Auth context
│   │   └── api/axios.js  # Axios instance with interceptors
│   └── package.json
│
└── README.md

🔐 Authentication & Roles
Role	Permissions
SUPERUSER	Full control, create/manage users
ADMIN	Manage production, materials, users
MANAGER	Create/approve batches & materials
OPERATOR	Read-only + Create raw material intake
🖥 Screens & Modules
Page	Features
Login	Email + password authentication
Dashboard	KPIs & recent activities
Suppliers	CRUD management
Raw Materials	CRUD + Used in production batches
Production Batches	Track input/output, statuses
Inventory	RAW / WIP / FINISHED
Users & Roles	Admin page for user management
🛠 Setup Instructions
🔹 Backend Setup
cd roms_backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

🔹 Frontend Setup
cd roms-frontend
npm install
npm run dev

🧪 API Endpoints (Sample)
Method	Endpoint	Description
POST	/api/auth/token/	Login
GET	/api/auth/me/	Current user info
GET	/api/core/materials/	List raw materials
POST	/api/core/batches/	Create production batch
🚀 Future Enhancements

Advanced analytics dashboards with charts

Invoicing & billing automation

Multi-warehouse inventory support

Mobile app version for operators

IoT scale integration for automatic weight tracking

📄 License

This project is developed for educational and commercial demonstration purposes.

👤 Author

Shivkumar Patel
Full-Stack Developer | Python | Django | React
🔗 GitHub: https://github.com/VishvaPl07

💼 LinkedIn (optional placeholder): https://linkedin.com/in/YOUR-PROFILE
