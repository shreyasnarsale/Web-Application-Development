# Postman Sample Requests and Responses

Base URL: http://localhost:5000/api

## 1) Create Student (POST /students)
Request Body:

{
  "studentName": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "mobileNumber": "9876543210",
  "course": "B.Tech Computer Science",
  "address": "Pune, Maharashtra",
  "percentage": 87.5
}

Expected Response (201):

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

## 2) Get All Students (GET /students)
Expected Response (200):

{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "681b1a2f0f2a2f5c31a17d20",
      "studentName": "Aarav Sharma",
      "email": "aarav.sharma@example.com",
      "mobileNumber": "9876543210",
      "course": "B.Tech Computer Science",
      "address": "Pune, Maharashtra",
      "percentage": 87.5
    }
  ]
}

## 3) Get Student by ID (GET /students/:id)
URL Example:
http://localhost:5000/api/students/681b1a2f0f2a2f5c31a17d20

Expected Response (200):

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

## 4) Update Student (PUT /students/:id)
Request Body:

{
  "studentName": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "mobileNumber": "9999999999",
  "course": "B.Tech Information Technology",
  "address": "Mumbai, Maharashtra",
  "percentage": 90.2
}

Expected Response (200):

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

## 5) Delete Student (DELETE /students/:id)
URL Example:
http://localhost:5000/api/students/681b1a2f0f2a2f5c31a17d20

Expected Response (200):

{
  "success": true,
  "message": "Student record deleted successfully.",
  "data": {
    "_id": "681b1a2f0f2a2f5c31a17d20",
    "studentName": "Aarav Sharma"
  }
}
