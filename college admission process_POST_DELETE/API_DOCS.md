# API Documentation

Base URL: `http://localhost:5000`

1) Create Student
- Endpoint: `POST /students`
- Content-Type: `application/json`
- Body: see sample JSON in README
- Success: `201` with created student object
- Errors: `400` for missing fields, `409` for duplicate email

2) Delete Student
- Endpoint: `DELETE /students/:id`
- Success: `200` with deleted student
- Errors: `404` if student not found

3) List Students (helper)
- Endpoint: `GET /students`

4) Get Student by ID (helper)
- Endpoint: `GET /students/:id`

Examples (curl)

Create:
```
curl -X POST http://localhost:5000/students \
 -H "Content-Type: application/json" \
 -d '{"name":"Shreyas","email":"shreyas@example.com","mobile":"9876543210","course":"IT","address":"Pune","percentage":85}'
```

Delete:
```
curl -X DELETE http://localhost:5000/students/<studentId>
```
