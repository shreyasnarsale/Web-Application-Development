# CityCare Hospital Management System

## Project Title
CityCare Hospital Management System — Patient Registration (WAD Project)

## Description
This is a beginner-friendly web application demonstrating a responsive patient registration page for a hospital management system. It includes a Bootstrap-based registration form, client-side validation, and a live patient counter stored in the browser's localStorage.

## Objective
Create a responsive, attractive patient registration interface suitable for practical exams using HTML, CSS, Bootstrap, and JavaScript.

## Features
- Patient registration form with required fields
- Live patient counter (persists in `localStorage`)
- Client-side validation for mobile number and email
- Responsive layout using Bootstrap cards and grid
- Success and error alerts using Bootstrap
 - Patient list view with delete and clear-all functionality
 - Patients persisted in `localStorage` as records
 - CSV export of patient records
 - Detailed patient view modal with delete from modal

## Technologies Used
- HTML5
- CSS3 (custom styles)
- Bootstrap 5 (CDN)
- JavaScript (vanilla)

## Installation Steps
1. Clone or download the project files.
2. Open `index.html` in a web browser. No build step required — Bootstrap is loaded from CDN.

## Usage Instructions
1. Fill in the patient details on the registration form.
2. Click "Submit Registration" to validate and register the patient.
3. Registered patient count appears in the right-hand card and persists across page reloads.
4. Use "Reset Count" to clear the local counter.

## Folder Structure
- [index.html](index.html) — Main page with form and layout
- [styles.css](styles.css) — Custom styling and theme
- [script.js](script.js) — Form handling and counter logic

## Future Enhancements
- Store patient records in IndexedDB or server-side database (e.g., Node.js + MongoDB)
- Add appointment scheduling and patient list view
- Add authentication for hospital staff
- Export/import patient lists (CSV)

## Author
Your Name Here

## License
This project is licensed under the MIT License.
