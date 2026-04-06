                        Finance Management Backend (RBAC System)

This project was developed as part of the Zorvyn Fintech assessment.  
It demonstrates backend development skills including API design, role-based access control, and structured data handling.

# Table of Contents:
1.  Project Overview
2.  Tech Stack
3.  Packages & Dependencies I Used in this Project:
4.  Features
5.  Project Structure
6.  Setup & Installation
7.  API Routes
8.  Response & Error Handling
9.  Assumptions
10. Optional Enhancements Implemented
11. Testing
12. Final Note

## 1. Project overview
    This is a Role-Based Finance Management System built for the Zorvyn Fintech assessment.

    It Supporst three user Roles:
        A.   Viewer
            - The Viewer can only view their own financial records
            - Has Access to Personalized Dashboard

        B.  Analyst
            Can view all the users and their financial records
            Cannot create, delete or update users or Financial Records

        C. Admin
            Full Access
            create/delete/update users and their Financial records

## 2. Tech stack:
    i. Runtime : Node.js
    ii. Backend : Express.js
    iii. Database : MongoDB (Mongoose)

## 3. Packages & Dependencies I Used in this Project:
    - bcrypt
    - cookie-parser
    - dotenv
    - express
    - express-validator
    - mongoose
    - jsonwebtoken

## 4. Features
    - Role-Based Access Control
    - JWT-based Authentication
    - Financial Records CRUD operations
    - Dashboard with aggregated insights:
        - Total income
        - Total expenses
        - Net balance
        - Category-wise data
        - Recent activity
        - Monthly trends
    - Soft Delete functionality implemented using 'isDeleted' flag in Schema
    - Async error handling (`asyncHandler`)
    - Structured API responses (`ApiResponse`)
    - Custom error handling (`ApiError`)
    - Clean middleware architecture

## 5. Project Structure: 
        src/
        ├── controllers/
        ├── db/
        ├── middlewares/
        ├── models/
        ├── routes/
        ├── services/
        ├── utils/
        ├── validations/
        ├── index.js (entry point)
        └── app.js

## 6.Setup & Installation Steps
    i.   Clone the Repository
    ii.  Create a `.env` file based on `.env.example`
    iii. Run `npm install` in the terminal to install all the dependencies
    iv. `npm run start` to start the Developement Server.

### The Admin Seeding Part:
On server startup, an admin user is automatically created if not already present in the database.

## 7. API Routes
### (For detailed request/response examples: [API_EXAMPLES.md](./API_EXAMPLES.md))

### Auth

- `POST /auth/login` -> Login user

### user (access by admin only)

- `GET /admin/getAllUsers`
- `POST /admin/registerNewUser`
- `PATCH /admin/updaterole/:id`
- `PATCH /admin/updatestatus/:id`
- `DELETE /admin/delete/:id`

### Finance (Admin Only)

- `GET /finance/getRecords`
- `POST /finance/createRecords`
- `PATCH /finance/updateRecords/:id`
- `DELETE /finance/deleteRecords/:id`

### Dashboard
- `GET /dashboard/getDashboard`  
    It Returns role-based dashboard data (varies for Viewer, Analyst, Admin)


## 8.  Response & Error Handling:
    - Centralized error handling using `ApiError`
    - Consistent API responses using `ApiResponse`
    - Async error handling using `asyncHandler`
    - Proper HTTP status codes used throughout

## 9.  Assumption
    i. Each user has a predefined role: admin, analyst, or viewer
    ii. Financial records are associated with users via userId
    iii. Soft delete is implemented using an isDeleted flag instead of permanen deletion
    iv. Authentication is handled using JWT tokens
    v. Admin is responsible for managing users and records

### Note: Token is returned in response body for testing convenience. In production,    the httpOnly cookie alone is sufficient.

## 10.  Optional Enhancements Implemented
The following additional features were implemented to improve completeness:

- JWT Authentication & Authorization
- Role-Based Access Control (RBAC)
- Soft Delete functionality
- Structured API responses
- Clean architecture
- Rate Limiting

## 11. Testing:
This project can be extended with: 
- Unit Testing using Jest 
- Integration Testing using Supertest

Due to time constraints, full test coverage is not implemented, but the architecture supports easy integration of testing.

## 12. Final Note
  This project focuses on:
    - Clean backend design
    - Logical access control
    - Maintainable code structure
    - Real-world API development practices
