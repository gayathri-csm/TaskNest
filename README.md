# TaskNest – Student Task Manager

TaskNest is a full-stack student task management application developed using the MERN stack. It helps students organize daily activities, manage deadlines, track task progress, and improve productivity.

## Features

- Create, view, update, and delete tasks.
- Set task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Add task descriptions and due dates.
- Search tasks by title.
- Filter tasks by status.
- View dashboard statistics.
- Store tasks in MongoDB for persistent data storage.
- Responsive lavender-themed user interface.

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB

## Project Structure

```text
TaskNest/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gayathri-csm/TaskNest.git
cd TaskNest
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI
