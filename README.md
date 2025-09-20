# Task Management System

## Overview
This is a Task Management System where users can:
- Sign up / log in
- Create projects
- Create tasks within projects with priority levels
- Update tasks
- Assign tasks to other users

---

## Architecture & System Choices
- **Backend:** Node.js + Express for API handling
- **Database:** MongoDB Atlas for cloud storage and scalability
- **Authentication:** JWT tokens
- **Frontend:** React with React Bootstrap for UI and React Router for routing
- **Folder structure:**
root/
├─ backend/
│ ├─ models/
│ ├─ controllers/
│ ├─ routes/
│ ├─ utils/
│ ├─ config/
│ └─ server.js
└─ frontend/
├─ src/
│ ├─ components/
│ ├─ pages/
│ └─ utils/
└─ package.json

yaml
Copy code

---

## Backend Setup

1. Navigate to the backend folder:


cd backend
Install dependencies:

bash
Copy code
npm install
Create a .env file in the backend root:

env
Copy code
MONGODB_URI=mongodb+srv://721135bappa:admin@cluster0.roeetgs.mongodb.net/task_management?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET_KEY=dlfijeoru3orlrjfld
JWT_REFRESH_SECRET_KEY=dlfjoerfoefeofjeo
NODE_ENV=development
PORT=3000
Start the backend server:

bash
Copy code
npm run dev
Backend will run at http://localhost:3000

Frontend Setup
Navigate to the frontend folder:

bash
Copy code
cd frontend
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm run dev
Open browser at http://localhost:5173
