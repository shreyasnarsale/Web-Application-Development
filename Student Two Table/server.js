/**
 * =====================================================
 * WAD Project: Student Two Table Display
 * =====================================================
 * 
 * Project Name: Student Records Management System
 * Description: A static web application to display 
 *              student records in two tables
 * Author: Student
 * Date: May 2026
 * 
 * =====================================================
 */

// Import Express.js framework
const express = require('express');

// Create an Express application instance
const app = express();

// Define the port number where the server will run
const PORT = 3000;

// =====================================================
// MIDDLEWARE CONFIGURATION
// =====================================================

/**
 * Serve static files from the 'public' folder
 * This includes HTML, CSS, JavaScript, and images
 * 
 * When a user requests /index.html or /styles.css,
 * Express will look for these files in the public folder
 */
app.use(express.static('public'));

// =====================================================
// ROUTE DEFINITIONS
// =====================================================

/**
 * GET route for the root path '/'
 * When user visits http://localhost:3000/
 * This will serve the public/index.html file automatically
 */
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// =====================================================
// ERROR HANDLING
// =====================================================

/**
 * Handle 404 errors (Page Not Found)
 * This middleware catches all unmatched routes
 */
app.use((req, res) => {
    res.status(404).sendFile(__dirname + '/public/404.html');
});

// =====================================================
// SERVER STARTUP
// =====================================================

/**
 * Start the Express server
 * Listen on the specified PORT
 * Print a message to console when server starts
 */
app.listen(PORT, () => {
    console.log('╔════════════════════════════════════════╗');
    console.log('║   Student Records Management System    ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log(`✓ Server is running successfully!`);
    console.log(`✓ Server is listening on port: ${PORT}`);
    console.log(`✓ Open your browser and visit: http://localhost:${PORT}/`);
    console.log(`✓ Press Ctrl+C to stop the server`);
    console.log('');
});

// Export the app for external use (if needed)
module.exports = app;
