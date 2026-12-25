# Student Task Manager

A full-stack MERN application that helps students organize, manage, and track their daily tasks.

## Features

- Add new tasks with titles and descriptions.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by All, Pending, and Completed status.
- Store task data in MongoDB.

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
student-task-manager/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/srushti1717/student-task-manager.git
cd student-task-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Database

MongoDB is used to store task information, including:
- Task title
- Description
- Completion status
- Created and updated timestamps

## Author

Srushti Patil

GitHub: https://github.com/srushti1717