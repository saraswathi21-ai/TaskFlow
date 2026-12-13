# TaskFlow – MERN Stack Task Management Application

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js and Node.js). TaskFlow helps users organize daily activities, manage priorities, track task progress and stay productive through an intuitive dashboard.

## 🚀 Features

### 🔐 User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected routes and authenticated API requests.
- User-specific task management.

### 📋 Task Management
- Create, view, update and delete tasks.
- Add task titles and descriptions.
- Organize tasks using categories.
- Set task priorities: Low, Medium and High.
- Track task statuses: Pending, In Progress and Completed.
- Assign due dates to tasks.

### 📊 Dashboard
- View total task statistics.
- Track completed, pending and in-progress tasks.
- View overall task completion progress.
- Search tasks.
- Filter tasks by status and priority.
- Sort tasks.

### 🛡️ Security and Validation
- Secure password storage using bcryptjs.
- JWT authentication middleware.
- Request validation.
- Helmet security headers.
- API rate limiting.
- User-specific database queries.
- Environment variables for sensitive configuration.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Express Validator |
| API Integration | Axios |
| Icons | Lucide React |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
TaskFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── create-task.png
│   └── task-list.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/saraswathi21-ai/TaskFlow.git
cd TaskFlow
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

If your backend folder is `client/server`, run:

```bash
cd server
npm install
```

If your backend folder is at the project root, navigate to that `server` folder instead.

### 4. Configure environment variables

Create a `.env` file inside the backend folder.

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the backend

From the backend folder, run:

```bash
npx nodemon server.js
```

The backend runs at:

`http://localhost:5000`

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Retrieve authenticated user profile |

### Task APIs

All task endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🗄️ Database Models

### User Model
- Name
- Email
- Password (hashed)
- Created and updated timestamps

### Task Model
- Title
- Description
- Priority
- Status
- Category
- Due date
- User reference
- Created and updated timestamps

## 📸 Application Screenshots

### 1. Login Page

![TaskFlow Login](screenshots/login.png)

### 2. Registration Page

![TaskFlow Registration](screenshots/register.png)

### 3. Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

### 4. Create Task

![Create Task](screenshots/create-task.png)

### 5. Task Management

![Task List](screenshots/task-list.png)

## 🔮 Future Enhancements

- Task reminders and notifications.
- Calendar-based task management.
- Advanced dashboard analytics.
- Automated testing.
- Cloud deployment.

## 👩‍💻 Author

**Chaithanya Saraswathi**

GitHub: [saraswathi21-ai](https://github.com/saraswathi21-ai)

Project Repository: [TaskFlow](https://github.com/saraswathi21-ai/TaskFlow)

## 📄 License

Developed as part of a software development technical assessment.
