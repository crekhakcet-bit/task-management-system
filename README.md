# Task Management System

A complete, beginner-friendly RESTful Task Management API built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **Mongoose**.

---

## 1. Project Overview

The **Task Management System** is a backend REST API that allows users to create, read, update, delete, filter, search, sort, paginate, and analyze tasks stored in MongoDB. It follows a clean MVC-inspired modular architecture (routes, controllers, models, middleware, config) suitable for learning backend development and production deployment.

## 2. Problem Statement

Managing daily tasks, academic assignments, or work items without structured tracking leads to missed deadlines and poor prioritization. A lightweight, reliable backend API is needed to persist tasks, track their progress (`Pending`, `In Progress`, `Completed`), prioritize work (`Low`, `Medium`, `High`), and surface overdue items or summary statistics.

## 3. Objectives

- Build a clean REST API using Node.js and Express.js with CommonJS (`require`).
- Persist task data in MongoDB Atlas using Mongoose schemas and timestamps.
- Implement full CRUD operations with strict input validation and centralized error handling.
- Support filtering, case-insensitive searching, sorting, pagination, overdue detection, and task statistics.
- Provide an importable Postman collection and clear documentation for local testing and Render deployment.

## 4. Features

### Core Functionality
- **Create Task** (`POST /api/tasks`)
- **Get All Tasks** (`GET /api/tasks`)
- **Get Single Task** (`GET /api/tasks/:id`)
- **Update Task** (`PATCH /api/tasks/:id`)
- **Delete Task** (`DELETE /api/tasks/:id`)
- **Filter by Status** (`?status=Pending|In Progress|Completed`)
- **Filter by Priority** (`?priority=Low|Medium|High`)
- **Case-Insensitive Title Search** (`?search=keyword`)
- **Sorting** (`?sort=latest|oldest|dueDate`)
- **Combined Filters** (`?search=project&status=In%20Progress&sort=latest`)
- **Task Statistics** (`GET /api/tasks/stats`)
- **Centralized Error Handling & Input Validation**

### Bonus Features
- **Pagination** (`?page=1&limit=5`) returning `currentPage`, `totalTasks`, `totalPages`, and `tasks`
- **Overdue Tasks** (`GET /api/tasks/overdue`) returning tasks with `dueDate` before the current date and status not `Completed`
- **Task Categories** (`Personal`, `Work`, `Study`, `General`, `Other`, defaulting to `General`)

## 5. Technologies Used

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework and routing
- **MongoDB Atlas** — Cloud NoSQL database
- **Mongoose** — ODM for MongoDB schema & validation
- **dotenv** — Environment variable management
- **Nodemon** — Auto-restarting development server
- **Postman** — API testing and collection runner
- **Git & GitHub** — Version control

## 6. Project Folder Structure

```text
Milestone-Project-3-Task-Management/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── postman/
│   └── Task-Management-API.postman_collection.json
├── screenshots/
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 7. MongoDB Atlas Setup Instructions

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and sign in or create a free account.
2. Create a new **M0 Free** cluster.
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development/Render access).
5. Click **Connect** → **Drivers** → copy your connection string:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/taskdb?retryWrites=true&w=majority
   ```

## 8. Environment Variable Configuration

Create a `.env` file in the project root (see `.env.example`):

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

> **Note:** Never commit `.env` to GitHub. It is excluded in `.gitignore`.

## 9. Installation Steps

### Backend
```bash
git clone <your-repo-url>
cd Milestone-Project-3-Task-Management
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## 10. How to Run Locally

### 1. Start the Backend Server (Port 5001)
```bash
cd Milestone-Project-3-Task-Management
npm run dev
```

### 2. Start the Frontend Development Server (Port 5173)
```bash
cd Milestone-Project-3-Task-Management/frontend
npm run dev
```

- **Frontend URL:** `http://localhost:5173`
- **Backend API URL:** `http://localhost:5001`

## 11. Complete API Endpoint Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Server health check |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | Retrieve all tasks (supports `status`, `priority`, `category`, `search`, `sort`, `page`, `limit`) |
| `GET` | `/api/tasks/stats` | Get task counts by status |
| `GET` | `/api/tasks/overdue` | Get overdue, non-completed tasks |
| `GET` | `/api/tasks/:id` | Retrieve a single task by ID |
| `PATCH` | `/api/tasks/:id` | Update a task by ID |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

### Example Request & Response JSON

**Create Task (`POST /api/tasks`)**

Request Body:
```json
{
  "title": "Complete Milestone Project 3",
  "description": "Build and test the Task Management REST API",
  "status": "Pending",
  "priority": "High",
  "category": "Study",
  "dueDate": "2026-12-31T23:59:59.000Z"
}
```

Response (`201 Created`):
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "6763a1b2c3d4e5f678901234",
    "title": "Complete Milestone Project 3",
    "description": "Build and test the Task Management REST API",
    "status": "Pending",
    "priority": "High",
    "category": "Study",
    "dueDate": "2026-12-31T23:59:59.000Z",
    "createdAt": "2026-12-19T04:30:00.000Z",
    "updatedAt": "2026-12-19T04:30:00.000Z"
  }
}
```

**Error Response (`400 Bad Request`)**
```json
{
  "success": false,
  "message": "Task title is required and cannot be empty."
}
```

## 12. HTTP Status Codes

- `200 OK` — Successful GET, PATCH, or DELETE operation
- `201 Created` — Successful task creation
- `400 Bad Request` — Validation error, invalid ObjectId, invalid JSON, or empty update body
- `404 Not Found` — Task not found or unknown route
- `500 Internal Server Error` — Unexpected server or database error

## 13. Postman Testing Instructions

1. Open **Postman**.
2. Click **Import** and select `postman/Task-Management-API.postman_collection.json`.
3. Ensure the `baseUrl` collection variable is set to `http://localhost:5000`.
4. Run **1. Server Health Check** and **2. Create Task** (which automatically saves `taskId` for subsequent requests).
5. Run the remaining requests or use Postman's **Collection Runner** to execute all 20 requests.

## 14. GitHub Repository Instructions

```bash
git status
git remote add origin <your-github-repository-url>
git branch -M main
git push -u origin main
```

## 15. Deployment Instructions Using Render

1. Push your code to GitHub (ensure `.env` is not committed).
2. Log in to [Render](https://render.com) and click **New +** → **Web Service**.
3. Connect your GitHub repository.
4. Configure the service:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Under **Environment Variables**, add:
   - `MONGO_URI`: your MongoDB Atlas connection string
   - `NODE_ENV`: `production`
6. Click **Create Web Service** and wait for deployment to complete.

## 16. Live API URL

- **Live API URL:** `https://your-render-service-url.onrender.com` *(Replace after deploying to Render)*

## 17. Screenshots

Add Postman and MongoDB Atlas screenshots to the `screenshots/` folder and reference them here.

## 18. AI Usage Declaration

AI tools were used for development assistance, debugging, and documentation. The developer reviewed, tested, and understood the full implementation.
