# TaskNest – Student Task Manager

A full-stack student task management application built using the MERN stack to help students organize their daily activities, manage deadlines, track progress, and improve productivity.

---

## Project Overview

TaskNest is a web-based task management application designed to make student life more organized and productive.

It provides a centralized dashboard where users can create, manage, update, and delete tasks while monitoring their progress through different task statuses and priorities.

The application features a clean, responsive lavender-themed interface and uses MongoDB for persistent data storage.

## Features

### 1. Dashboard
- View an overview of all tasks.
- Display total task statistics.
- Track pending, in-progress, and completed tasks.

### 2. Task Management
- Create new tasks.
- View existing tasks.
- Edit task details.
- Delete tasks.
- Add task descriptions and due dates.

### 3. Task Prioritization
Organize tasks using three priority levels:
- Low
- Medium
- High

### 4. Task Status Tracking
Track task progress using:
- Pending
- In Progress
- Completed

### 5. Search and Filtering
- Search tasks by title.
- Filter tasks according to their status.

### 6. User Interface
- Clean and simple dashboard.
- Lavender-themed visual design.
- Responsive layout.

### 7. Database Integration
- MongoDB database integration.
- Persistent task storage using Mongoose.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API | REST API |
| Version Control | Git and GitHub |
| AI-assisted Review | CodeZero |

---

## Project Architecture

TaskNest follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend communicates with the backend through REST API requests.
3. Express.js handles incoming API requests.
4. Mongoose interacts with the MongoDB database.
5. The backend returns responses to the frontend.

---

## Project Structure

```text
TaskNest/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/gayathri-csm/TaskNest.git
```

Navigate to the project directory:

```bash
cd TaskNest
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

Start the backend server:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal from the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

---

## API Documentation

The backend exposes REST API endpoints for task management.

Base URL:

```text
http://localhost:5000/api/tasks
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve dashboard statistics |

### API Functionality

**POST – Create Task**

Creates a new task using the provided task details.

**GET – Retrieve Tasks**

Fetches all stored tasks from MongoDB.

**PUT – Update Task**

Updates an existing task using its MongoDB ObjectId.

**DELETE – Delete Task**

Deletes a task using its MongoDB ObjectId.

**GET – Dashboard Statistics**

Retrieves task counts for the dashboard, including total, pending, in-progress, and completed tasks.

---

## Database Model

The application uses a Mongoose Task model.

The task schema includes:

| Field | Data Type | Description |
|---|---|---|
| title | String | Task title |
| description | String | Task description |
| priority | String | Low, Medium, or High |
| status | String | Pending, In Progress, or Completed |
| dueDate | Date | Task deadline |

The schema also uses default values and validation for required fields and allowed enum values.

---

## AI-Assisted Development – CodeZero

CodeZero was used as an AI-assisted development and code-review tool during the TaskNest project.

### CodeZero Activities

The following activities were performed using CodeZero:

- Reviewed the existing backend structure.
- Analyzed Express API routes and Mongoose models.
- Examined CRUD operations and error-handling mechanisms.
- Reviewed MongoDB ObjectId casting behavior.
- Identified potential input-validation improvements.
- Analyzed date validation and task schema constraints.
- Reviewed backend security practices.
- Examined environment-variable handling and CORS configuration.
- Suggested improvements for code quality and maintainability.

### Code Review Findings

The review highlighted potential improvements in:

- Consistency of API error responses.
- Input validation for task titles and descriptions.
- Date validation.
- Handling of invalid ObjectIds.
- Protection of sensitive environment variables.
- CORS configuration.
- Database query efficiency.
- Error-message handling.

### Role of CodeZero

CodeZero provided code analysis, explanations, and recommendations during the review process.

The read-only review activities documented here did not automatically modify the project files. Suggested improvements were treated as recommendations for developer evaluation and verification.

The final implementation decisions, testing, and project management remain the developer's responsibility.

---

## Error Handling and Validation

The backend uses Mongoose validation and Express error-handling mechanisms.

Examples include:

- Required task title validation.
- Priority and status enum validation.
- MongoDB ObjectId casting.
- Handling tasks that do not exist.
- API error responses for failed operations.
