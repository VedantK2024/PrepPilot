# PrepPilot – Student Placement Tracker

## Project Overview

PrepPilot is a MERN stack web application designed to help students manage their placement preparation in one place.

It allows students to track job applications, manage interviews, and organize preparation tasks through a simple dashboard.

## Features

- **Dashboard:** Displays application, interview, task, and offer statistics.
- **Application Management:** Add, view, update, and delete job applications.
- **Interview Management:** Schedule, view, update, and delete interviews.
- **Task Management:** Create, track, update, and delete preparation tasks.
- **Form Validation:** Prevents submission of missing or blank required fields.
- **Delete Confirmation:** Helps prevent accidental deletion.
- **Responsive Layout:** Sidebar navigation and responsive page layout.
- **404 Page:** Handles invalid application routes.

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React.js, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Database ODM | Mongoose |
| API Communication | Axios |
| Routing | React Router |
| Development Tool | VS Code |

## Project Architecture

```text
PrepPilot/
│
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       ├── App.css
│       ├── api.js
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd PrepPilot
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add your MongoDB connection string and other required environment variables using the variable names from your `.env.example`.

Never upload your actual `.env` file or database credentials.

### 4. Start the backend

```bash
npm run dev
```

Backend address:

`http://localhost:5000`

### 5. Install frontend dependencies

Open a second terminal:

```bash
cd PrepPilot/client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend address:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check server and database |
| GET | `/api/applications` | Get applications |
| POST | `/api/applications` | Add application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/interviews` | Get interviews |
| POST | `/api/interviews` | Add interview |
| PUT | `/api/interviews/:id` | Update interview |
| DELETE | `/api/interviews/:id` | Delete interview |
| GET | `/api/tasks` | Get tasks |
| POST | `/api/tasks` | Add task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Testing and Verification

The following activities have been manually checked during development:

- Backend API CRUD operations using Postman.
- MongoDB connection and data persistence.
- React frontend page navigation.
- Adding and viewing application records.
- Updating interview and task statuses.
- Delete confirmation dialogs.
- Required-field validation.
- Invalid URL handling through the 404 page.

Further testing may be required before production use.

## Code0 Extension Activities

Document the actual activities performed using the Code0 VS Code extension.

| Activity | What Code0 helped with | Independent verification | Result |
|---|---|---|---|
| 1. Architecture review | [Add actual details] | [Add what you checked] | [Add result] |
| 2. Backend API review | [Add actual details] | [Add Postman checks] | [Add result] |
| 3. Database review | [Add actual details] | [Add MongoDB checks] | [Add result] |
| 4. Frontend review | [Add actual details] | [Add browser checks] | [Add result] |
| 5. Final review | [Add actual details] | [Add tests performed] | [Add result] |

Only include activities you actually performed.

## Screenshots

Add screenshots of your working application in a `screenshots` folder.

Suggested screenshots:

1. Dashboard
2. Applications page
3. Interviews page
4. Tasks page
5. Settings page

## Future Improvements

- User authentication and authorization.
- Improved dashboard charts.
- Search and filtering.
- More detailed error messages.
- Automated testing.

## Author

Developed as a MERN Stack project for a student placement tracking application.
