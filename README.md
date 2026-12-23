PrepPilot_README
PrepPilot — Student Placement Tracker
PrepPilot is a web application built with the MERN stack to help students organize their placement preparation. It brings job applications, interviews, and preparation tasks together in one dashboard.
Features
Dashboard: Shows an overview of applications, upcoming interviews, pending tasks, and offers.
Job applications: Add, view, update application status, and delete application records.
Interview management: Schedule interviews, view interview details, update status, and delete records.
Preparation tasks: Create tasks, set a due date and priority, track progress, and delete tasks.
Form validation: Checks required fields before submitting forms.
Delete confirmation: Asks for confirmation before a record is deleted.
Page navigation: Provides separate pages for Dashboard, Applications, Interviews, Tasks, and Settings, plus a not-found page for unknown routes.
The Settings page currently provides information about the application; it does not yet contain user-configurable preferences.
Technology stack
Part
Technologies
Frontend
React, Vite, CSS
Backend
Node.js, Express.js
Database
MongoDB, Mongoose
API requests
Axios
Client-side routing
React Router
UI icons
Lucide React
Project structure
PrepPilot/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Dashboard and feature pages
│   │   ├── services/         # Frontend service code
│   │   ├── App.jsx           # Application routes and layout
│   │   ├── api.js            # API client
│   │   ├── app.css           # Application styling
│   │   ├── index.css         # Global styling
│   │   └── main.jsx          # React entry point
│   ├── index.html
│   └── package.json
├── server/
│   ├── config/               # Database connection
│   ├── controllers/          # Request handling and business logic
│   ├── middleware/           # Express middleware
│   ├── models/               # Mongoose data models
│   ├── routes/               # REST API routes
│   ├── .env.example          # Example environment configuration
│   ├── server.js             # Express server entry point
│   └── package.json
├── .gitignore
├── package.json
└── README.md
​
Run the project locally
Prerequisites
Node.js and npm
Git
A MongoDB database (for example, a MongoDB Atlas cluster)
1. Clone the repository
git clone <https://github.com/VedantK2024/PrepPilot.git>
cd PrepPilot
​
2. Install backend dependencies
cd server
npm install
​
3. Configure the database
Create a file named .env inside the server folder. Use server/.env.example as the template and fill in the required values for your own MongoDB database and server configuration.
Do not commit or share your .env file, MongoDB password, or connection string. The .gitignore file is configured to exclude environment files.
4. Start the backend
From the server folder, run:
npm run dev
​
The backend is configured to run at http://localhost:5000.
5. Install frontend dependencies
Open a second terminal at the project root and run:
cd client
npm install
​
6. Start the frontend
From the client folder, run:
npm run dev
​
Vite normally serves the frontend at http://localhost:5173. Open that address in your browser.
Keep both the backend and frontend terminals running while using the application.
Main API routes
All API routes use the /api prefix.
Resource
Method
Endpoint
Purpose
Health
GET
/api/health
Check server/database status
Applications
GET
/api/applications
List applications
Applications
GET
/api/applications/:id
Get one application
Applications
POST
/api/applications
Create an application
Applications
PUT
/api/applications/:id
Update an application
Applications
DELETE
/api/applications/:id
Delete an application
Interviews
GET
/api/interviews
List interviews
Interviews
GET
/api/interviews/:id
Get one interview
Interviews
POST
/api/interviews
Create an interview
Interviews
PUT
/api/interviews/:id
Update an interview
Interviews
DELETE
/api/interviews/:id
Delete an interview
Tasks
GET
/api/tasks
List tasks
Tasks
GET
/api/tasks/:id
Get one task
Tasks
POST
/api/tasks
Create a task
Tasks
PUT
/api/tasks/:id
Update a task
Tasks
DELETE
/api/tasks/:id
Delete a task
Data tracked
Applications: Company, job role, application status, application date, and notes.
Interviews: Company, job role, interview date, interview type, status, and notes.
Tasks: Title, description, due date, priority, and progress status.
Testing and verification
During development, the backend health check and create/read/update/delete API operations for the three resources were manually checked using Postman. The frontend was also manually checked for page navigation, displaying saved records, status updates, required-field validation, delete confirmation dialogs, and the not-found route.
These are manual development checks, not a claim that an automated test suite or production-readiness review has been completed.
Code0 extension activity record
Record three to five activities that you actually perform with the Code0 VS Code extension. For each activity, briefly note what you asked Code0 to review or help with, what it suggested, what you independently checked (for example, in Postman, MongoDB, the browser, or the terminal), and the outcome. Do not list activities that were not performed.
Activity
What I asked Code0 to do
How I independently checked it
Outcome
1.
Complete after performing the activity.
2.
Complete after performing the activity.
3.
Complete after performing the activity.
4. (optional)
Complete after performing the activity.
5. (optional)
Complete after performing the activity.
Screenshots
## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.PNG)

### Applications
![Applications](screenshots/applications.PNG)
![Applications 2](screenshots/applications2.PNG)

### Interviews
![Interviews](screenshots/interviews.PNG)
![Interviews 2](screenshots/interviews1.PNG)

### Tasks
![Tasks](screenshots/task.PNG)
![Tasks 2](screenshots/task1.PNG)

### Settings
![Settings](screenshots/settings.PNG)
Add screenshots of the running application to a screenshots/ folder and embed them here before submission. Suggested screenshots are the Dashboard, Applications, Interviews, and Tasks pages.
Possible future improvements
User authentication and individual student accounts
Search, sorting, and filtering
More detailed loading and error states
Automated frontend and backend tests
Deployment for public online access
Repository
GitHub: https://github.com/VedantK2024/PrepPilot
Author
Developed as a student MERN stack project.