# College Admission Management API

## 1. Objective
Build a clean and beginner-friendly REST API for handling college admission data using Node.js, Express.js, and MongoDB. The system supports full CRUD operations with special focus on GET and PUT APIs.

## 2. Refined Problem Description
Educational institutes need a simple backend service to manage student admission records in a structured way. This project provides a practical exam-ready API that stores student data in MongoDB and allows users to create, read, update, and delete admission entries in JSON format.

## 3. Key Features
- REST API architecture using Express.js
- MongoDB integration using Mongoose
- Full CRUD operations for student admission records
- Responsive frontend dashboard using HTML, CSS, and JavaScript
- Proper GET APIs:
  - Get all students
  - Get student by ID
- Proper PUT API:
  - Update student by ID
- JSON request/response format
- Error handling for invalid IDs, missing records, and validation failures

## 4. Technology Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML5, CSS3, JavaScript (Frontend)
- Postman (for API testing)

## 5. Folder Structure
```text
college-admission-management-api/
│
├── server.js
├── package.json
├── config/
│   └── db.js
├── models/
│   └── Student.js
├── controllers/
│   └── studentController.js
├── routes/
│   └── studentRoutes.js
└── public/
  ├── index.html
  ├── style.css
  └── app.js
```

## 6. Student Admission Fields
- studentName
- email
- mobileNumber
- course
- address
- percentage

## 7. Installation and Setup Instructions
1. Install Node.js from https://nodejs.org
2. Install and run MongoDB locally
3. Open terminal in the project folder
4. Initialize npm (already done in this project):
   - `npm init -y`
5. Install dependencies:
   - `npm install express mongoose`
   - `npm install --save-dev nodemon`
6. Start MongoDB service
7. Run the API server:
   - Development mode: `npm run dev`
   - Production mode: `npm start`

## 8. API Base URL
```text
http://localhost:5000/api
```

## 8A. Frontend URL
```text
http://localhost:5000
```

## 9. API Endpoints
- POST /students
- GET /students
- GET /students/:id
- PUT /students/:id
- DELETE /students/:id

Full endpoint-wise request/response examples are available in [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

## 10. Usage Instructions
1. Start MongoDB.
2. Start the API server.
3. Open browser and visit `http://localhost:5000` to use the frontend dashboard.
4. Use the form to create students and the table actions to edit/delete records.
5. Open Postman for direct API testing.
6. Test endpoints using JSON body and the sample requests in API documentation.

## 11. Sample JSON Data
Use this in POST/PUT request body:

```json
{
  "studentName": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "mobileNumber": "9876543210",
  "course": "B.Tech Computer Science",
  "address": "Pune, Maharashtra",
  "percentage": 87.5
}
```

## 12. Output Description
- Successful operations return `success: true` with relevant `data`.
- Failed operations return `success: false` with meaningful error messages.
- GET `/students` returns all records and a `count` field.
- PUT `/students/:id` returns updated student record.

## 13. Future Enhancements
- Add authentication and role-based access
- Add pagination, filtering, and search
- Add input sanitization and advanced validation
- Add unit/integration tests
- Add API versioning and Swagger documentation

## 14. Conclusion
This project provides a practical and clean REST API implementation for a College Admission Process. It is suitable for WAD practical exams and can be extended into a full production-ready admission management backend.

## 15. Author
Your Name

## 16. License
MIT
