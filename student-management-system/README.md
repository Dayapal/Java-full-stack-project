# Student Management System

Full-stack Student Management System built with **Spring Boot 3 (Java 21)**, **MySQL**, and **React + Vite**.

## Project Structure

```text
student-management-system/
├── backend/                  # Spring Boot REST API (port 8080)
│   ├── src/main/java/com/example/studentmanagement/
│   │   ├── config/           # CORS configuration
│   │   ├── controller/       # REST endpoints (/api/students)
│   │   ├── dto/              # Request, response, and error DTOs
│   │   ├── entity/           # JPA Student entity
│   │   ├── exception/        # Custom exceptions & global advice
│   │   ├── repository/       # Spring Data JPA repository
│   │   └── service/          # Business logic & validation
│   └── src/test/java/        # Controller & service unit tests
└── frontend/                 # React + Vite SPA (port 5173)
    └── src/
        ├── components/       # Header, StatsCards, StudentTable, modals, Toast
        ├── hooks/            # useStudents hook
        ├── pages/            # StudentsPage
        └── services/         # studentService API client
```

## Prerequisites

- **Java 21**
- **MySQL 8+**
- **Node.js 18+** and **npm**

## Backend Setup (`backend/`)

1. Configure environment variables (see `backend/.env.example`):

   PowerShell example:
   ```powershell
   $env:DB_HOST="localhost"
   $env:DB_PORT="3306"
   $env:DB_NAME="student_management_db"
   $env:DB_USERNAME="root"
   $env:DB_PASSWORD="your_mysql_password_here"
   $env:CORS_ALLOWED_ORIGINS="http://localhost:5173"
   ```

2. Run tests:
   ```powershell
   cd student-management-system\backend
   .\mvnw.cmd test
   ```

3. Start the backend server:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

   The API will be available at `http://localhost:8080/api/students`.

## Frontend Setup (`frontend/`)

1. Install dependencies and start the dev server:
   ```powershell
   cd student-management-system\frontend
   npm install
   npm run dev
   ```

2. Open `http://localhost:5173` in your browser. Vite proxies `/api` requests to `http://localhost:8080`.

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/students` | List all students (optional `?search=` by name or email) |
| `GET` | `/api/students/{id}` | Get a single student by ID |
| `POST` | `/api/students` | Create a new student |
| `PUT` | `/api/students/{id}` | Update an existing student |
| `DELETE` | `/api/students/{id}` | Delete a student |
