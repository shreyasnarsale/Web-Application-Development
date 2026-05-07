# Student Registration System

## Description

A beginner-friendly web app to collect user registration data (First name, Last name, DOB, Gender, Mobile, Email), store it in Local Storage, and display registered users on a separate page.

## Objective

Create a responsive registration form with client-side validation and persistent storage using Local Storage. Provide a clean display of stored users.

## Features

- Validation: required fields, mobile (10 digits), email format
- Local Storage: store and retrieve user records
- Responsive UI: Bootstrap + custom CSS
- Display page: list all registered users in a table
- Clear all registrations button

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5 (CDN)
- JavaScript (vanilla)

## Installation

No build tools required. To run the app:

1. Clone or copy the project folder to your machine.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox).

## Usage

1. Open [index.html](index.html)
2. Fill the form (all fields required).
3. Click `Register`. You will be redirected to `display.html` which shows all saved records.
4. Use `Clear All` on `display.html` to remove all stored users.

## Folder Structure

- [index.html](index.html) — registration form
- [display.html](display.html) — shows stored data
- [styles.css](styles.css) — custom styles
- [script.js](script.js) — validation & Local Storage logic

## Validation Rules

- Mobile number must be exactly 10 digits
- Email must be a valid email format (HTML5 validation)
- All fields are required

## Future Enhancements

- Add edit/delete per-user actions
- Persist to server via REST API
- Add search/filter/sort on display page
- Add file export (CSV) and pagination

## Author

Your Name Here

## License

MIT
