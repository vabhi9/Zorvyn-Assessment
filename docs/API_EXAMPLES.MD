## POST /auth/login

### Request Body
```json
{
"email": "testuser2@test.com",
"password": "testuser2@test.com"
}
```

### Response
```json
{
    "statusCode": 200,
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDI3MzAzOWI3ZTA2NzcxM2U4ZWRiZiIsInJvbGUiOiJ2aWV3ZXIiLCJpYXQiOjE3NzU0MTI1MzcsImV4cCI6MTc3NTQ5ODkzN30.OnhIjuDhpm1-9FN8N0_tT5HTZMglGWLTUKK3-KGIrck"
    },
    "message": "Login successful",
    "success": true
}
```




## User Operations (Admin Only)

## POST /admin/registerNewUser
> Requires Admin Authentication

### Headers
```http
Authorization: Bearer <JWT_TOKEN>
```

### Request Body
```json
{
    "fullName":{
        "firstName": "Test",
        "lastName": "User4"
    },
    "email": "testuser4@test.com",
    "password": "testuser4@test.com",
    "role": "analyst"
}
```

### Response
```json
{
    "statusCode": 201,
    "data": {
        "fullName": {
            "firstName": "Test",
            "lastName": "User4"
        },
        "email": "testuser4@test.com",
        "password": "$2b$10$SeisP16v1ujc/5hrWewhZucd/KtsNmnAWnJxLWK96gVBZir5bsXYe",
        "role": "analyst",
        "status": "active",
        "_id": "69d2a7e168c677a830c92035",
        "createdAt": "2026-04-05T18:20:17.672Z",
        "updatedAt": "2026-04-05T18:20:17.672Z",
        "__v": 0
    },
    "message": "User registered successfully",
    "success": true
}
```

## GET /admin/getAllUsers

### Response
```json
{
    "statusCode": 200,
    "data": {
        "result": {
            "data": [
                {
                    "fullName": {
                        "firstName": "Test",
                        "lastName": "User3"
                    },
                    "_id": "69d273169b7e067713e8edc1",
                    "email": "testuser3@test.com",
                    "role": "analyst",
                    "status": "active",
                    "createdAt": "2026-04-05T14:35:02.558Z",
                    "updatedAt": "2026-04-05T14:35:02.558Z",
                    "__v": 0
                },
                {
                    "fullName": {
                        "firstName": "Test",
                        "lastName": "User4"
                    },
                    "_id": "69d2a7e168c677a830c92035",
                    "email": "testuser4@test.com",
                    "role": "analyst",
                    "status": "active",
                    "createdAt": "2026-04-05T18:20:17.672Z",
                    "updatedAt": "2026-04-05T18:20:17.672Z",
                    "__v": 0
                }
            ],
            "pagination": {
                "totalRecords": 3,
                "totalPages": 1,
                "currentPage": 1,
                "limit": 10
            }
        }
    },
    "message": "Users fetched successfully",
    "success": true
}
```


## GET /finance/getRecords
```json
{
    "statusCode": 200,
    "data": {
        "result": {
            "data": [],
            "pagination": {
                "totalRecords": 0,
                "totalPages": 0,
                "currentPage": 1,
                "limit": 10
            }
        }
    },
    "message": "Records fetched successfully",
    "success": true
}
```


## POST dashboard/getdashboard
```json
{
    "statusCode": 201,
    "data": {
        "userId": "69d272ef9b7e067713e8edbd",
        "amount": 630,
        "type": "expense",
        "category": "Food",
        "date": "2026-04-05T18:11:33.152Z",
        "notes": "Spent Rs. 630 on food",
        "isDeleted": false,
        "_id": "69d2b08c68c677a830c92049",
        "__v": 0
    },
    "message": "Record created successfully",
    "success": true
}
```


## GET /dashboard/getDashboard
```json
{
    "statusCode": 200,
    "data": {
        "totalIncome": 0,
        "totalExpense": 630,
        "balance": -630,
        "categoryStats": [
            {
                "_id": "Food",
                "total": 630
            }
        ],
        "recentTransactions": [
            {
                "_id": "69d2b08c68c677a830c92049",
                "userId": "69d272ef9b7e067713e8edbd",
                "amount": 630,
                "type": "expense",
                "category": "Food",
                "date": "2026-04-05T18:11:33.152Z",
                "notes": "Spent Rs. 630 on food",
                "isDeleted": false,
                "__v": 0
            }
        ],
        "monthlyTrends": [
            {
                "_id": {
                    "year": null,
                    "month": null,
                    "type": "expense"
                },
                "total": 630
            }
        ]
    },
    "message": "Dashboard data fetched successfully",
    "success": true
}
```