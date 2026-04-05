# Finance Data Processing and Access Control Backend

> A Role-Based Finance Management System built for the Zorvyn Fintech assessment.
> Designed with clean architecture, structured API design, and production-grade error handling.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [Roles & Permissions](#roles--permissions)
- [API Documentation](#api-documentation)
- [Error Handling](#error-handling)
- [Assumptions](#assumptions)
- [Known Limitations](#known-limitations)

---

## Project Overview

This backend system powers a finance dashboard where users interact with financial records based on their assigned role. The system enforces strict role-based access control (RBAC), ensuring that each role can only perform actions permitted to them.

Three roles are supported: **Admin**, **Analyst**, and **Viewer** — each with clearly defined boundaries over users, financial records, and dashboard data.

---

## Tech Stack

| Layer          | Technology        |
|----------------|-------------------|
| Runtime        | Node.js           |
| Framework      | Express.js        |
| Database       | MongoDB (Mongoose)|
| Authentication | JWT + HTTP Cookie |
| Validation     | express-validator |
| Password       | bcrypt            |

---

## Features

- **Role-Based Access Control (RBAC)** — Three roles with clearly enforced permissions
- **JWT Authentication** — Secure token-based auth stored in `httpOnly` cookies
- **Financial Records CRUD** — Create, read, update, and soft-delete financial entries
- **Advanced Filtering** — Filter records by type, category, and date range
- **Pagination** — All list endpoints support `page` and `limit` query params
- **Dashboard Analytics** — Aggregated insights including total income, expenses, net balance, category-wise totals, recent activity, and monthly trends
- **Soft Delete** — Records are flagged with `isDeleted` instead of being permanently removed
- **Global Error Handling** — Centralized error handler with consistent JSON responses
- **Input Validation** — Request validation via `express-validator` middleware
- **Auto Admin Seeding** — Default admin account created automatically on first server start

---

## Project Structure

```
src/
├── controllers/
│   ├── auth.controller.js        # Login logic
│   ├── dashboard.controller.js   # Dashboard data
│   ├── finance.controller.js     # Financial records CRUD
│   └── user.controller.js        # User management
├── db/
│   ├── connectdb.js              # MongoDB connection
│   └── admin.seed.js             # Auto admin seeding
├── middleware/
│   ├── auth.middleware.js        # JWT verification
│   ├── error.middleware.js       # Global error handler
│   ├── role.middleware.js        # Role-based access control
│   └── validation.middleware.js  # express-validator handler
├── models/
│   ├── financial.model.js        # Finance record schema
│   └── user.model.js             # User schema + bcrypt hook
├── routes/
│   ├── admin.routes.js
│   ├── auth.routes.js
│   ├── dashboard.routes.js
│   └── finance.routes.js
├── services/
│   └── dashboard.service.js      # Dashboard aggregation logic
├── utils/
│   ├── ApiError.js               # Custom error class
│   ├── ApiResponse.js            # Structured response class
│   ├── asyncHandler.js           # Async error forwarding
│   └── paginate.js               # Reusable pagination utility
├── validations/
│   ├── admin.validation.js
│   └── finance.validation.js
├── app.js                        # Express app setup
├── constants.js                  # App-wide constants
└── index.js                      # Entry point
```

---

## Setup & Installation

**1. Clone the repository**
```bash
git clone https://github.com/vabhi9/Zorvyn-Assessment.git
cd Zorvyn-Assessment
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure environment variables**
```bash
cp .env.example .env
# Fill in your values in .env
```

**4. Start the development server**
```bash
npm run start
```

> On first start, the system automatically seeds a default admin account into the database if one does not already exist.

---

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

| Variable       | Description                              |
|----------------|------------------------------------------|
| `PORT`         | Server port (default: 4000)              |
| `MONGODB_URI`  | MongoDB connection string                |
| `JWT_SECRET`   | Secret key for signing JWT tokens        |
| `JWT_EXPIRES_IN` | Token expiry duration (e.g. `1d`, `7d`) |
| `NODE_ENV`     | `development` or `production`            |

---

## Roles & Permissions

| Action                        | Viewer | Analyst | Admin |
|-------------------------------|--------|---------|-------|
| Login                         | ✅     | ✅      | ✅    |
| View own dashboard            | ✅     | ✅      | ✅    |
| View own financial records    | ✅     | ✅      | ✅    |
| View all users                | ❌     | ✅      | ✅    |
| Create / update / delete users| ❌     | ❌      | ✅    |
| Create financial records      | ❌     | ❌      | ✅    |
| Update financial records      | ❌     | ❌      | ✅    |
| Delete financial records      | ❌     | ❌      | ✅    |
| View all records & analytics  | ❌     | ❌      | ✅    |

---

## API Documentation

All responses follow this structure:

```json
{
    "statusCode": 200,
    "data": {},
    "message": "Success message",
    "success": true
}
```

### Auth Routes `/auth`

#### POST `/auth/login`
Accessible by all users.

**Request Body:**
```json
{
    "email": "abhinav.admin@zorvyn.com",
    "password": "yourpassword"
}
```

**Success Response `200`:**
```json
{
    "statusCode": 200,
    "data": null,
    "message": "Login successful",
    "success": true
}
```
> JWT token is set as an `httpOnly` cookie automatically.

---

### Admin Routes `/admin`
> All routes require Admin role except `getAllUsers` which is also accessible by Analyst.

#### GET `/admin/getAllUsers`
Returns paginated list of users based on the requester's role.

**Query Params:** `page`, `limit`

**Success Response `200`:**
```json
{
    "statusCode": 200,
    "data": {
        "data": [...],
        "pagination": {
            "totalRecords": 25,
            "totalPages": 3,
            "currentPage": 1,
            "limit": 10
        }
    },
    "message": "Users fetched successfully",
    "success": true
}
```

#### POST `/admin/registerNewUser`
Creates a new user. Admin only.

**Request Body:**
```json
{
    "fullName": {
        "firstName": "John",
        "lastName": "Doe"
    },
    "email": "john.doe@example.com",
    "password": "securepassword",
    "role": "viewer"
}
```

**Success Response `201`:**
```json
{
    "statusCode": 201,
    "data": { ...userObject },
    "message": "User registered successfully",
    "success": true
}
```

#### PATCH `/admin/updaterole/:id`
Updates a user's role. Admin only.

**Request Body:**
```json
{
    "role": "analyst"
}
```

#### PATCH `/admin/updatestatus/:id`
Updates a user's status. Admin only.

**Request Body:**
```json
{
    "status": "inactive"
}
```

#### DELETE `/admin/delete/:id`
Deletes a user permanently. Admin only.

---

### Finance Routes `/finance`
> All routes are Admin only.

#### GET `/finance/getRecords`
Returns paginated financial records with optional filters.

**Query Params:**

| Param       | Type   | Description                  |
|-------------|--------|------------------------------|
| `type`      | String | `income` or `expense`        |
| `category`  | String | e.g. `Food`, `Salary`        |
| `startDate` | Date   | Filter from date             |
| `endDate`   | Date   | Filter to date               |
| `page`      | Number | Page number (default: 1)     |
| `limit`     | Number | Records per page (default: 10)|

**Example:**
```
GET /finance/getRecords?type=income&category=Food&page=1&limit=10
```

#### POST `/finance/createRecords`
Creates a new financial record.

**Request Body:**
```json
{
    "userId": "mongoObjectId",
    "amount": 5000,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15",
    "notes": "Monthly salary"
}
```

#### PATCH `/finance/updateRecords/:id`
Updates an existing financial record.

#### DELETE `/finance/deleteRecords/:id`
Soft deletes a record by setting `isDeleted: true`.

---

### Dashboard Routes `/dashboard`
> Accessible by all roles. Returns data scoped to the user's role.

#### GET `/dashboard/getDashboard`
Returns aggregated dashboard data.

**Success Response `200`:**
```json
{
    "statusCode": 200,
    "data": {
        "totalIncome": 50000,
        "totalExpenses": 30000,
        "netBalance": 20000,
        "categoryWise": [...],
        "recentActivity": [...],
        "monthlyTrends": [...]
    },
    "message": "Dashboard data fetched successfully",
    "success": true
}
```

---

## Error Handling

All errors return a consistent JSON structure:

```json
{
    "statusCode": 404,
    "data": null,
    "message": "User not found",
    "success": false
}
```

| Status Code | Meaning                        |
|-------------|--------------------------------|
| `400`       | Bad request / validation error |
| `401`       | Unauthorized / invalid token   |
| `403`       | Forbidden / insufficient role  |
| `404`       | Resource not found             |
| `500`       | Internal server error          |

---

## Assumptions

- Each user has exactly one predefined role: `admin`, `analyst`, or `viewer`
- Financial records are associated with users via `userId` field
- Soft delete is implemented using an `isDeleted` flag — records are never permanently removed
- Authentication is handled via JWT stored in `httpOnly` cookies
- Admin is the only role responsible for creating and managing users and financial records
- The default admin account is seeded automatically on first server start
- `NODE_ENV` is set to `development` locally and `production` on deployment

---

## Known Limitations

- No unit or integration tests implemented due to time constraints — architecture supports Jest and Supertest integration
- No API rate limiting implemented
- No Swagger/OpenAPI documentation
- Analyst role currently has read-only access to users but no access to financial records directly

---

> Built with focus on clean backend design, logical access control, and maintainable code structure.