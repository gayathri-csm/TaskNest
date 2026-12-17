# TaskNest – MERN Stack Student Task Management Application

TaskNest is a full-stack student task management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It helps students organize academic and personal tasks, manage deadlines, track progress, and monitor their activities through a simple dashboard.

## 1. Project Overview

TaskNest is a web-based task management application designed to simplify task organization and improve productivity.

Users can create, view, update, and delete tasks, assign priorities, track task statuses, set due dates, and monitor overall progress through a dashboard.

The application uses React.js for the frontend, Node.js and Express.js for backend API development, and MongoDB for data storage.

## 2. Problem Statement

Students often manage multiple assignments, academic activities, and personal tasks simultaneously. Without a centralized management system, tracking deadlines, remembering pending work, and monitoring progress can become difficult.

TaskNest addresses this problem by providing a centralized platform to:

- Organize academic and personal tasks.
- Set priorities and deadlines.
- Track task completion status.
- Update and delete existing tasks.
- Search and filter tasks.
- Monitor progress through dashboard statistics.

## 3. Features

### Dashboard
- Displays the total number of tasks.
- Shows pending, in-progress, and completed tasks.
- Provides an overview of task progress.

### Task Management
- Create new tasks.
- View existing tasks.
- Update task details.
- Delete tasks.
- Store task information in MongoDB.

### Task Organization
- Set priorities: Low, Medium, and High.
- Set statuses: Pending, In Progress, and Completed.
- Add task descriptions.
- Set due dates.

### Search and Filtering
- Search tasks by title.
- Filter tasks based on their status.

### Error Handling
- Validates required task information.
- Handles invalid MongoDB ObjectIds.
- Returns error responses for failed API operations.
- Handles requests for tasks that do not exist.

### User Interface
- Clean and responsive dashboard.
- Simple navigation.
- Pastel lavender-themed interface.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application logic |
| CSS | Styling |
| Git and GitHub | Version control |

## 5. Application Architecture

TaskNest follows a client-server architecture.

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express backend.
3. Express handles incoming API requests.
4. Mongoose communicates with MongoDB.
5. MongoDB stores and retrieves task information.
6. The backend sends responses to the frontend.
7. React updates the dashboard based on the received data.

### Architecture Flow

```text
             User
               |
               v
        React Frontend
               |
          HTTP Requests
               |
               v
        Express.js Server
               |
               v
           Node.js
               |
               v
           Mongoose
               |
               v
            MongoDB
```

## 6. Project Structure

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
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── screenshots/
│   ├── TaskNest-update1.png
│   ├── TaskNest-update.png
│   ├── TaskNest-delete.png
│   ├── TaskNest-delete1.png
│   ├── TaskNest-create.png
│   ├── TaskNest-add.png
│   └── TaskNest-add1.png
│
└── README.md
```

## 7. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/gayathri-csm/TaskNest.git
```

Navigate to the project directory:

```bash
cd TaskNest
```

### Step 2: Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the URL displayed in the terminal, usually:

```text
http://localhost:5173
```

The TaskNest application is now ready to use.

## 8. API Documentation

The backend provides REST APIs to perform task management operations.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/stats` | Retrieve dashboard statistics |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### API Operations

**1. Create Task – POST**

Accepts task details and saves a new task in MongoDB.

**2. Get Tasks – GET**

Retrieves all stored tasks from the database.

**3. Update Task – PUT**

Updates an existing task using its MongoDB ObjectId.

**4. Delete Task – DELETE**

Deletes a task using its MongoDB ObjectId.

**5. Dashboard Statistics – GET**

Retrieves task counts used to display dashboard statistics.

### API Error Handling

The backend handles failed API operations and returns HTTP error responses.

| HTTP Status | Description |
|---|---|
| 400 Bad Request | Invalid task ID or validation failure |
| 404 Not Found | Requested task does not exist |
| 500 Internal Server Error | Server-side failure, particularly during task retrieval |

Examples of handled errors:

- Creating a task without a required title.
- Updating or deleting a task using an invalid MongoDB ObjectId.
- Updating or deleting a task that does not exist.
- Handling database or server errors during API requests.

Error handling can be improved further by implementing consistent status codes and centralized error middleware.

## 9. Database Design

TaskNest uses MongoDB to store task information.

The Task model contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| title | String | Task title (required) |
| description | String | Task description |
| priority | String | Low, Medium, or High |
| status | String | Pending, In Progress, or Completed |
| dueDate | Date | Task deadline |

Mongoose is used to define the schema, validate task information, and interact with the MongoDB database.

## 10. Application Screenshots

The following screenshots demonstrate the TaskNest interface and its major operations.

### Update Task

![TaskNest Update 1](screenshots/TaskNest-update1.png)

![TaskNest Update](screenshots/TaskNest-update.png)

### Delete Task

![TaskNest Delete](screenshots/TaskNest-delete.png)

![TaskNest Delete 1](screenshots/TaskNest-delete1.png)

### Create and Add Tasks

![TaskNest Create](screenshots/TaskNest-create.png)

![TaskNest Add](screenshots/TaskNest-add.png)

![TaskNest Add 1](screenshots/TaskNest-add1.png)

## 11. Testing and Debugging

The application was tested manually to verify its major functionalities.

| Test Case | Expected Result |
|---|---|
| Create a task with valid details | Task is saved successfully |
| Create a task without a title | Validation error is returned |
| Retrieve all tasks | Existing tasks are displayed |
| Update a task | Task details are updated |
| Delete a task | Selected task is removed |
| Update using an invalid task ID | Error response is returned |
| Delete using an invalid task ID | Error response is returned |
| Update or delete a non-existing task | Not-found response is returned |
| Retrieve dashboard statistics | Task counts are displayed |

The frontend and backend were tested locally to verify API communication, database operations, and CRUD functionality.

## 12. Code0 AI Development Experience

Code0 was used as an AI-assisted development tool during the development and review of TaskNest.

It helped in understanding backend implementation, reviewing API behaviour, identifying potential issues, and exploring possible improvements.

The following activities were covered during the Code0-assisted review:

### Activity 1: Backend Code Understanding

Used Code0 to review the backend structure and understand how Express routes, Mongoose models, and the server work together.

### Activity 2: API Error Handling Review

Reviewed how errors are handled in GET, POST, PUT, and DELETE operations and identified possible improvements in error handling consistency.

### Activity 3: MongoDB ObjectId Validation

Reviewed how invalid MongoDB ObjectIds and valid but non-existing task IDs are handled by the backend.

### Activity 4: Input Validation Review

Reviewed the task schema, including required fields, priority values, status values, optional descriptions, and due dates.

### Activity 5: Backend Improvement Suggestions

Explored possible improvements such as centralized error handling, JSON error responses, stronger input validation, and restricting CORS.

### Independent Verification

Code0 suggestions were treated as recommendations rather than automatically accepted changes. The existing application behaviour and API operations were independently checked during development.

The Code0 review was read-only; its suggestions were not automatically applied to the source code.

## 13. Known Limitations

- The application does not currently include user authentication.
- Tasks are not separated into individual user accounts.
- CORS configuration is open and should be restricted before production deployment.
- Advanced task reminders and notifications are not implemented.
- API error handling and validation can be improved further.
- The application is intended as a functional project demonstration rather than a production-ready task management platform.

## 14. Future Enhancements

- User registration and login.
- Individual user task management.
- Email and deadline reminders.
- Calendar