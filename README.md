# School Management System — Backend

A Spring Boot REST API backend for a multi-institute School Management System supporting JWT authentication, role-based access, core academic management, and extended ERP modules[cite: 8, 124, 175].

## Tech Stack

- **Java:** 17
- **Framework:** Spring Boot 4.1.0 (Web, Data JPA, Security, Validation, Mail)
- **Database:** MySQL
- **Authentication:** JWT (JJWT) + BCrypt password encoding
- **API Docs:** Springdoc OpenAPI / Swagger UI
- **Build Tool:** Maven (`mvnw` wrapper included)
- **Utilities:** Lombok[cite: 9, 83, 84]

## Core Modules & API Endpoints

| Module | Base Endpoint | Description |
| :--- | :--- | :--- |
| Auth & Password Reset | `/api/auth` | Register, login (JWT), forgot/reset password via OTP |
| Dashboard | `/api/dashboard` | Summary counts for students, teachers, classes, attendance |
| Institutes | `/api/institutes` | Multi-institute setup and configuration |
| Academic Years | `/api/academic-years` | Session management and active year switching |
| Students | `/api/students` | CRUD, pagination, and search by name, email, or student ID |
| Teachers | `/api/teachers` | CRUD, pagination, search, and subject assignment |
| Classes & Sections | `/api/classes`, `/api/sections` | Class/section CRUD and class-subject mapping |
| Subjects | `/api/subjects` | Subject catalog CRUD and pagination |
| Attendance | `/api/attendance` | Daily attendance marking and filtering by student/date |
| Timetable | `/api/timetable` | Period scheduling with teacher conflict detection |
| Exams & Results | `/api/exams`, `/api/results` | Exam scheduling and student result records |
| Fees | `/api/fees` | Fee structures, payments, receipts, and summary |
| Notices | `/api/notices` | School-wide or audience-specific announcements |
| Leave Requests | `/api/leaves` | Student/teacher leave submission and approval |
| Library | `/api/library` | Book catalog, issue/return tracking, and late-fine calculation |
| Transport | `/api/transport` | Bus routes, drivers, stops, and monthly fees |
| File Upload | `/api/upload` | Student and teacher photo uploads[cite: 154, 155, 156, 157, 158, 159, 160, 161, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174] |

## Prerequisites

- Java 17
- MySQL running locally on port `3306`
- Maven (or use the included `./mvnw` / `mvnw.cmd` wrapper)[cite: 8, 9, 54]

## Configuration

Update `src/main/resources/application.properties` (or set matching environment variables):

```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/School_Managementdb?createDatabaseIfNotExist=true}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:your_password}
server.port=${PORT:8088}
jwt.secret=${JWT_SECRET:your_long_secret_key}

The API serves at `http://localhost:8088/api` by default (see `src/main/resources/application.properties`).

## Run tests

```bash
./mvnw test
```
