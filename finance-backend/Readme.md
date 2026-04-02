# Finance Data Processing and Access Control Backend

A secure, role-based backend REST API for managing financial records and generating dashboard analytics. Built for the Zorvyn Backend Developer Intern assignment.

## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** SQLite (Chosen for simplicity and zero-configuration setup to make reviewing easy)
* **Authentication:** JWT (JSON Web Tokens)
* **Security:** bcryptjs (Password hashing)

## Architecture & Design Decisions
1. **Separation of Concerns:** The application is strictly divided into `routes`, `controllers`, and `middleware`. This keeps the business logic highly testable and maintainable.
2. **Role-Based Access Control (RBAC):** Implemented via custom middleware.
   * `ADMIN`: Full access to create, view, and manage records/users.
   * `ANALYST`: Can view records and access aggregated dashboard summaries.
   * `VIEWER`: Read-only access to basic endpoints (scalable for future UI).
3. **Database Aggregation:** Instead of pulling all records into Node.js memory to calculate dashboard totals, the aggregation (`SUM`) is handled directly at the database layer for optimal performance.

## Setup Instructions

1. **Clone and Install**

```bash
npm install
```

2. **Environment Variables**

Create a `.env` file in the root directory:

```env
PORT=3000
JWT_SECRET=your_super_secret_key
```

3. **Run the Application**

```bash
npm run dev
```

Note: The SQLite database will automatically initialize and create the required tables on the first run.

## Core API Endpoints

### Authentication

- `POST /api/auth/register` - Create a new user (Requires: email, password, role)
- `POST /api/auth/login` - Returns a JWT token

### Financial Records

- `POST /api/records` - Create a new transaction (ADMIN only)
- `GET /api/records` - List transactions with optional `?type=` or `?category=` filters (ADMIN, ANALYST)

### Dashboard Analytics

- `GET /api/dashboard/summary` - Returns aggregated total income, expenses, and net balance (ADMIN, ANALYST)

Note: For protected routes, pass the JWT token in the headers as: `Authorization: Bearer <token>`

## Assumptions & Trade-offs

Database Choice: SQLite was selected to ensure the evaluator can run the project immediately without needing to spin up a PostgreSQL container. In a production environment, I would migrate this schema to PostgreSQL.

Pagination: For the scope of this assignment, pagination was omitted from the `GET /api/records` endpoint to keep the logic focused on RBAC, but it would be a necessary addition for a production build.

---

### **Step 3: Final Review & Submission Prep**

1. Stop your server by pressing `Ctrl + C` in the terminal where `nodemon` is running.
2. Ensure you delete the `node_modules` folder before zipping your project (otherwise the file size will be massive). You can do this by running `rm -rf node_modules` in your terminal.
3. Zip the entire `finance-backend` folder.
4. Go to the Zorvyn portal before the **Monday, April 06** deadline, upload your zip file, and hit submit.

You now have a clean, logically structured backend that hits every single requirement on their rubric. Good luck with the evaluation!
