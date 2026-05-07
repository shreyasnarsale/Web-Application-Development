# College Admission Management API
**Objective:** Provide a simple, secure REST API to manage college admission records (students) with create and delete operations exposed as JSON endpoints and persistent storage in MongoDB.
**Refined Problem Description:** Create a backend service to accept student admission data (name, email, mobile, course, address, percentage), store it in MongoDB, and expose endpoints for creating and deleting student records. Include a polished frontend for testing and Postman examples for API verification.
**Key Features**
- **REST API:** JSON-based endpoints for CRUD (focus on POST and DELETE).
- **MongoDB integration:** Persistent storage via Mongoose.
- **Validation & errors:** Required-field checks and proper HTTP error codes (400, 404, 409, 500).
- **Frontend demo:** Bootstrap SPA to list, create, and delete students.
- **Postman collection & docs:** Ready-to-import collection and curl examples.

**Technology Stack**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon (dev)

**Prerequisites**
- Node.js v14+ installed
- MongoDB running locally or a MongoDB URI (Atlas)

**Quick Start**
1. Install dependencies:

```bash
npm install
```

2. (Optional) Set `MONGO_URI` and `PORT` environment variables. Example (Windows cmd):

```bash
set MONGO_URI=mongodb://127.0.0.1:27017/college_admission_db
set PORT=5000
```

3. Start MongoDB (if using local):

```bash
# platform-specific; example for a local mongod
mongod --dbpath C:\data\db
```

4. Start the server (development):

```bash
npm run dev
```

Server will print URLs on startup, for example:

- Local: http://localhost:5000/
- Network: http://192.168.x.y:5000/ (if available)

Open the frontend at the Local URL to try the UI.

**Folder Structure**
- [server.js](server.js) — entrypoint and static server
- [package.json](package.json)
- [config/db.js](config/db.js) — MongoDB connection helper
- [models/Student.js](models/Student.js) — Mongoose schema
- [controllers/studentController.js](controllers/studentController.js) — request handlers
- [routes/studentRoutes.js](routes/studentRoutes.js) — Express routes
- [public/](public/) — frontend files: `index.html`, `app.js`, `styles.css`
- [postman_collection.json](postman_collection.json) — import into Postman
- [API_DOCS.md](API_DOCS.md) — API reference and curl examples

**Environment Variables**
- `MONGO_URI` — (optional) MongoDB connection string. Defaults to `mongodb://127.0.0.1:27017/college_admission_db`.
- `PORT` — server port (defaults to `5000`).

**API Endpoints**
- POST `/students` — Create a new student.
  - Body (JSON): `name`, `email`, `mobile`, `course`, optional `address`, `percentage`.
  - Success: 201 Created
  - Errors: 400 (bad request), 409 (duplicate email), 500 (server error)

- DELETE `/students/:id` — Delete a student by MongoDB `_id`.
  - Success: 200 OK with deleted student object
  - Errors: 404 (not found), 500 (server error)

- GET `/students` — List students (helper for frontend)
- GET `/students/:id` — Get single student (helper)

**Example JSON (POST /students)**

```json
{
  "name": "Shreyas",
  "email": "shreyas@example.com",
  "mobile": "9876543210",
  "course": "IT",
  "address": "Pune",
  "percentage": 85
}
```

**Sample curl**
Create:

```bash
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Shreyas","email":"shreyas@example.com","mobile":"9876543210","course":"IT","address":"Pune","percentage":85}'
```

Delete:

```bash
curl -X DELETE http://localhost:5000/students/<studentId>
```

**Frontend**
Open the Local URL printed by the server to use the Bootstrap SPA located in the `public` folder. The UI supports:
- Create student (form)
- List students (table)
- Delete a student (button)

**Postman**
Import `postman_collection.json` from the project root to get ready-made requests for Create and Delete.

**Output Description**
- Successful POST: `{ message: 'Student created successfully', student: { ... } }` (HTTP 201)
- Successful DELETE: `{ message: 'Student deleted successfully', student: { ... } }` (HTTP 200)
- Errors: JSON object with `error` field and appropriate HTTP status code

**Future Enhancements**
- Add input validation with `express-validator` or `Joi`.
- Implement authentication and authorization (JWT).
- Add update endpoints (PUT/PATCH) and more search/filter options.
- Add server-side pagination and sorting for the list endpoint.
- Deploy to cloud with MongoDB Atlas, Docker, CI/CD.

**Conclusion**
This repository contains a compact, production-ready starting point for a College Admission Management API. It includes clear instructions, a working frontend, and Postman examples to help you test the POST and DELETE functionality quickly.

**Author**: Your Name

**License**: MIT
# College Admission Management API

## Description
Simple REST API for managing college admissions (student records) using Node.js, Express and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon (dev)

## Installation
1. Install Node.js (v14+)
2. Install MongoDB and run it locally or provide a connection string via `MONGO_URI` environment variable.
3. Install dependencies:

```bash
npm install
```

4. Start server in development:

```bash
npm run dev
```

Server defaults to `http://localhost:5000`.

## API Endpoints

- POST `/students` — Create a new student (JSON body).
- DELETE `/students/:id` — Delete an existing student by ID.
- GET `/students` — List students (helper).
- GET `/students/:id` — Get student by ID (helper).

## Sample POST JSON

```json
{
  "name": "Shreyas",
  "email": "shreyas@example.com",
  "mobile": "9876543210",
  "course": "IT",
  "address": "Pune",
  "percentage": 97
}
```

## Folder Structure

- `server.js` — main server
- `package.json`
- `config/db.js` — MongoDB connection
- `models/Student.js` — Mongoose schema
- `controllers/studentController.js` — handlers
- `routes/studentRoutes.js` — routes
- `public/index.html` — simple frontend

## Usage
1. Run MongoDB.
2. Start the server.
3. Use Postman or the included frontend (`public/index.html`) to test `POST /students` and `DELETE /students/:id`.

## Author
Your Name

## License
MIT
