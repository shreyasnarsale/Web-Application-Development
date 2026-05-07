# CineTick - Movie Ticket Booking System

## Description
CineTick is a modern, responsive Node.js web application designed for a Web Application Development (WAD) project. It serves a static website using Express.js to present a premium movie ticket booking interface. The application features an aesthetic UI with high-quality movie posters, interactive booking modals, and a responsive grid layout.

## Features
- **Express Static Server:** Uses Node.js and Express to serve HTML, CSS, and JS files.
- **Premium UI Design:** Built with Bootstrap 5 and custom CSS for a modern, dark-themed aesthetic with vibrant gradients and hover animations.
- **Responsive Layout:** fully responsive across all devices (mobile, tablet, desktop).
- **Interactive Booking:** JavaScript-powered modal functionality for booking confirmations.
- **High-Quality Media:** AI-generated cinematic movie posters.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Framework:** Bootstrap 5

## Folder Structure
```
node.js---movie-ticket-booking/
├── package.json
├── package-lock.json
├── server.js               # Express server configuration
├── README.md               # Project documentation
└── public/                 # Static files served by Express
    ├── index.html          # Main HTML structure
    ├── styles.css          # Custom aesthetic styles
    ├── script.js           # Interactive booking logic
    └── images/             # Movie poster images
        ├── action.png
        ├── horror.png
        ├── romance.png
        └── scifi.png
```

## Installation Steps
1. **Prerequisites:** Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. **Clone/Navigate:** Open your terminal and navigate to the project directory.
3. **Install Dependencies:** Run the following command to install Express:
   ```bash
   npm install
   ```

## Usage Instructions
1. **Start the Server:**
   ```bash
   node server.js
   ```
2. **Access the Application:** Open your web browser and navigate to `http://localhost:3000`.
3. **Interact:** Browse the movies, test the hover effects, and click "Book Now" to view the booking confirmation modal.

## Author
[Author Placeholder]

## License
This project is licensed under the MIT License.
