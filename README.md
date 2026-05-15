# Task Team Manager Dashboard

A full-stack task management web application that helps users manage daily tasks efficiently with authentication and dashboard features.

---

## Features

- User Authentication (Login/Register)
- Create Tasks
- Update Tasks
- Delete Tasks
- Dashboard UI
- Protected Routes using JWT
- MongoDB Database Integration

---

## Tech Stack

### Frontend
- React.js
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcrypt.js

---

## Project Structure

```bash
task-manager/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/pravv37/task-team_manager_dashboard.git
```

---

## Backend Setup

```bash
cd backend
npm install
npm start
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## Environment Variables

Create a `.env` file inside backend folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## Author

Praveen Sharma

---

## GitHub Repository

https://github.com/pravv37/task-team_manager_dashboard
