                      Finance Data Processing and Access Control Backend

Hi Team, Thank you for the opportunity to work on this assignment. It helped me strengthen my understanding of backend development, especially in areas like API design, access control, and data handling. I tried my best to cover all the aspects and Instructions mentioned in the Description.

Now Let's Move forward to show what I built:

1.  Project overview
    I've Developed the Role-Based Finance Management System, in which there are total 3 roles,

        A.   Viewer
            - The Viewer can only view their own financial records
            - Has Access to Personalized Dashboard
            - I've implemented two way Security in it first one in the Authentication   middleware itself and the another one a role Middleware for an Extra Check.

        B.  Analyst
            Can:
                - The Analyst only have the access to View their own Financial records
                - view all the Users
                - their Records and their activities.

            Cannot:
                but can not access to create/delete/update users
                and also cannot create/delete & modify financial records.

        C. Admin
            The Admin have the full control over the System. Admin can Create, Delete Update the users. Admin is the only entity which is responsile to create, delete, update, filter all the financial Records.

2. Packages & Depencencies I Used in this Project:
    - cookie-parser
    - express-validator
    - dotenv
    - express
    - express-validator
    - mongoose
    - jsonwebtoken

2.  Features
    A. Role-Based Access Control
    B. JWT-based Authentication
    C. Financial Records CRUD operations
    D. Dashboard with aggregated insights: - Total income - Total expenses - Net balance - Category-wise data - Recent activity - Monthly trends
    E. Soft Delete functionality implemented using 'isDeleted' flag in Schema
    F. Handeling aynnchronous Operation by using utility 'src/utils/asyncHandler.js'
    F. Structured API design using a pre-defined utility 'src/utils/ApiResponse.js'
    G. Error handling using custom utility class using a pre-defined utility 'src/utils/ApiError.js'
    H. Middleware Grouping for cleaner Coding Practices

3.  Tech stack:
    i. Backend : I've used Express as the Core Framework
    ii. Runtime : Node.js is the Runtime Environment
    iii. Database : MongoDB is the Database
    iv. Authentication : For Authentication, I've implemented JWT

4.  Setup steps
    After sucessfully download the program from Github,
        i.   Create a `.env` file based on `.env.example` and provide your own values.
        i.   Add all the Required Environment Variables in .env file
        ii.  run 'npm install' in the terminal to install all the dependencies
        iii. npm 'run start' to start the Developement Server.

The Admin Seeding Part:
I've developed the system in such a way soo that, after run 'npm start'.
It will automatically creates the Admin in the DB, who have the complete access over the System (If not already present in DB).

5.  API Route List:
    Routes are divided into 4 categories and each category have their own perefix:

        i. /auth
            i.i /auth/login --> Accessible for everyone and it is used for Login to any user.

        ii. /admin --> Only Admin accessible routes except one which is '/admin/getAllUsers'

            ii.i '/admin/getAllUsers' --> Admin can access all the users and can also manage them here.

            ii.ii '/admin/registerNewUser' --> Only accessible by the admin to create new users.

            ii.iii '/admin/updaterole/:id' --> use to update the Role of user with unique   MongoDB ID, from Viewer to analyst or vice versa.

            ii.iv '/admin/updatestatus/:id' --> use to update the Status of user with unique MongoDB ID, from active to inactive or vice versa.

            ii.v '/admin/delete/:id' --> use to delete any user, follow up with their unique MongoDB ID.

        iii. /finance --> Strictly Accessible by the admin, not even analyst
            iii.i   '/finance/getRecords' --> Get all records (with & without custom filters)
            Eg. 'http://localhost:4000/finance/getRecords/?type=income&category=Food'
            iii.ii  '/finance/createRecords' --> to Create record
            iii.iii '/finance/updateRecords/:id' --> for Update record
            iii.iv  '/finance/deleteRecords/:id' --> for Delete record

        iv. /dashboard --> Can be access by user of any role, but represent different data to different types of Users.

            iv.i '/dashboard/getDashboard' --> This is the same route accessible for all types of users, but It represents different data to the users, on the basis of their Role.

6.  Assumption --> GPT, I can't remember, If you find add by your own.
    i. Each user has a predefined role: admin, analyst, or viewer
    ii. Financial records are associated with users via userId
    iii. Soft delete is implemented using an isDeleted flag instead of permanent deletion
    iv. Authentication is handled using JWT tokens
    v. Admin is responsible for managing users and records

7.  Validation & Error Handling:
    - Input validation is implemented using middleware
    - Custom error handling is implemented using a utility: 'src/utils/ApiError.js', in which I've used the Error Class of Node.JS.

    - Proper HTTP status codes are used for all responses

8. Optional Enhancements Implemented

Although optional, the following features are included, because App Looks Incomplete without it:
    - JWT-based Authentication & Authorization
    - Role-based access control (RBAC)
    - Soft Delete functionality
    - Structured API responses
    - Clean project architecture

9. Testing:

This project can be extended with:
    - Unit Testing using Jest
    - Integration Testing using Supertest

Due to time constraints, full test coverage is not implemented, but the architecture supports easy integration of testing.


* Final Note
    This project focuses on:
    - Clean backend design
    - Logical access control
    - Maintainable code structure
    - Real-world API development practices