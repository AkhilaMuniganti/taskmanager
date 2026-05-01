# Team Task Manager

A full-stack task management application with RBAC, project management, and dashboard statistics.

## Tech Stack
- **Backend**: Java (Spring Boot 3), Spring Security, JWT, JPA
- **Frontend**: React (Vite), Axios, Lucide-react
- **Database**: MySQL

## Features
- **Authentication**: JWT-based Signup/Login.
- **RBAC**: 
  - **ADMIN**: Create projects, assign tasks.
  - **MEMBER**: View tasks, update status.
- **Dashboard**: Real-time stats for Total, Completed, Pending, and Overdue tasks.
- **Overdue Highlighting**: Tasks past their due date are marked as Overdue.

## Setup Instructions

### Backend
1. Ensure you have JDK 17 and Maven installed.
2. Update `src/main/resources/application.properties` with your MySQL credentials.
3. Run `mvn spring-boot:run`.

### Frontend
1. Ensure you have Node.js installed.
2. Navigate to `frontend` directory.
3. Run `npm install`.
4. Run `npm run dev`.

## Deployment to Railway

### 1. Database
- Create a MySQL database on Railway.
- Copy the Connection URL and credentials.

### 2. Backend
- Create a new service on Railway from your GitHub repo.
- Set the root directory to `backend`.
- Add Environment Variables:
  - `SPRING_DATASOURCE_URL`: Your Railway MySQL URL.
  - `MYSQLUSER`: Your Railway MySQL user.
  - `MYSQLPASSWORD`: Your Railway MySQL password.
  - `JWT_SECRET`: A long random string.
  - `PORT`: 8080

### 3. Frontend
- Create a new service on Railway.
- Set the root directory to `frontend`.
- Add Environment Variable:
  - `VITE_API_URL`: Your deployed backend URL. (Note: You'll need to update `axios.js` to use this env var).

## API Endpoints List
- `POST /api/auth/signup`: Register user
- `POST /api/auth/signin`: Login and get JWT
- `POST /api/projects`: Create project (ADMIN)
- `GET /api/projects`: Get user's projects
- `POST /api/tasks`: Create task (ADMIN)
- `PATCH /api/tasks/{id}/status`: Update task status
- `GET /api/tasks/my`: Get assigned tasks
- `GET /api/dashboard/stats`: Get dashboard statistics
