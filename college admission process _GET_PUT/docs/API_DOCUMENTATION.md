# API Documentation - College Admission Management API

Base URL: `http://localhost:5000/api`

## 1. Create Student
- Method: POST
- Endpoint: `/students`
- Description: Add a new student admission record.

### Request Body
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

### Success Response (201)
```json
{
  "success": true,
  "message": "Student admission record created successfully.",
  "data": {
    "_id": "681b1a2f0f2a2f5c31a17d20",
    "studentName": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "mobileNumber": "9876543210",
    "course": "B.Tech Computer Science",
    "address": "Pune, Maharashtra",
    "percentage": 87.5,
    "createdAt": "2026-05-07T09:00:00.000Z",
    "updatedAt": "2026-05-07T09:00:00.000Z",
    "__v": 0
  }
}
```

## 2. Get All Students
- Method: GET
- Endpoint: `/students`
- Description: Fetch all student admission records.

### Success Response (200)
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "681b1a2f0f2a2f5c31a17d20",
      "studentName": "Aarav Sharma",
      "email": "aarav.sharma@example.com",
      "mobileNumber": "9876543210",
      "course": "B.Tech Computer Science",
      "address": "Pune, Maharashtra",
      "percentage": 87.5,
      "createdAt": "2026-05-07T09:00:00.000Z",
      "updatedAt": "2026-05-07T09:00:00.000Z",
      "__v": 0
    }
  ]
}
```

## 3. Get Student By ID
- Method: GET
- Endpoint: `/students/:id`
- Description: Fetch one student record by MongoDB ObjectId.

### Success Response (200)
```json
{
  "success": true,
  "data": {
    "_id": "681b1a2f0f2a2f5c31a17d20",
    "studentName": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "mobileNumber": "9876543210",
    "course": "B.Tech Computer Science",
    "address": "Pune, Maharashtra",
    "percentage": 87.5
  }
}
```

### Error Response (404)
```json
{
  "success": false,
  "message": "Student not found."
}
```

## 4. Update Student By ID (PUT)
- Method: PUT
- Endpoint: `/students/:id`
- Description: Update existing student record by ID.

### Request Body
```json
{
  "studentName": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "mobileNumber": "9999999999",
  "course": "B.Tech Information Technology",
  "address": "Mumbai, Maharashtra",
  "percentage": 90.2
}
```

### Success Response (200)
```json
{
  "success": true,
  "message": "Student record updated successfully.",
  "data": {
    "_id": "681b1a2f0f2a2f5c31a17d20",
    "studentName": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "mobileNumber": "9999999999",
    "course": "B.Tech Information Technology",
    "address": "Mumbai, Maharashtra",
    "percentage": 90.2
  }
}
```

## 5. Delete Student By ID
- Method: DELETE
- Endpoint: `/students/:id`
- Description: Remove a student record by ID.

### Success Response (200)
```json
{
  "success": true,
  "message": "Student record deleted successfully.",
  "data": {
    "_id": "681b1a2f0f2a2f5c31a17d20",
    "studentName": "Aarav Sharma"
  }
}
```

## Common Error Responses
### Invalid ObjectId (400)
```json
{
  "success": false,
  "message": "Invalid student ID format."
}
```

### Validation Error (400)
```json
{
  "success": false,
  "message": "Failed to create student record.",
  "error": "Student validation failed: email: Please enter a valid email address"
}
```

## Postman Testing Guide
1. Open Postman and create a new collection: `College Admission API`.
2. Add requests for each endpoint with base URL: `http://localhost:5000/api`.
3. For POST and PUT requests:
   - Select Body -> raw -> JSON
   - Paste sample JSON from this document
4. Check response status codes and JSON messages.
5. Copy one created `_id` value and reuse it in GET/PUT/DELETE by ID requests.

## Sample Postman Request/Response Set

### POST Request
- URL: `http://localhost:5000/api/students`
- Body: (same as Create Student request body)

### POST Response
- Status: `201 Created`
- Returns created student object.

### GET All Request
- URL: `http://localhost:5000/api/students`

### GET All Response
- Status: `200 OK`
- Returns array of students.

### PUT Request
- URL: `http://localhost:5000/api/students/<student_id>`
- Body: updated JSON data

### PUT Response
- Status: `200 OK`
- Returns updated student object.
