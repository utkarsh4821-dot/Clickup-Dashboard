# ClickUp Admin Dashboard (MERN Stack)

A single-admin web dashboard to perform full CRUD operations on ClickUp tasks, lists, spaces, and teams via a secure Node.js/Express proxy layer.

## Architecture

- **Backend**: Node.js, Express, MongoDB (with Mongoose), JWT authentication, bcrypt password hashing, and Axios ClickUp proxy service.
- **Frontend**: React (Vite), React Router v7, Lucide Icons, and modern dark-mode CSS design system.
- **Security**: The ClickUp API token is strictly stored server-side in `backend/.env`. The frontend authentication relies on short-lived JWTs stored in memory.

---

## Quick Start

### 1. Install Dependencies
Run from the root or within both subdirectories:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables
- Copy `backend/.env.example` to `backend/.env` (preconfigured with defaults):
  - Set `CLICKUP_API_KEY` to your regenerated ClickUp personal API token.
  - Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` for administrative access.

### 3. Seed Admin Credentials (Optional)
```bash
cd backend
npm run seed
```

### 4. Run Servers
In terminal 1 (Backend API):
```bash
cd backend
npm run dev
# Running on http://localhost:5000/api
```

In terminal 2 (Frontend Dashboard):
```bash
cd frontend
npm run dev
# Running on http://localhost:3000
```

---

## Features
- **Admin Login**: Secure login with JWT issuance.
- **Workspaces Overview**: ViewClickUp teams and spaces.
- **Lists & Spaces Drill-down**: Seamless navigation through spaces to task lists.
- **Full Task CRUD**:
  - **Create**: Add new tasks with title, description, status, priority, and tags.
  - **Read**: Dynamic task table with status badges and priority indicators.
  - **Update**: Edit existing task details via modal interface.
  - **Delete**: Confirmation modal to safely remove tasks.
