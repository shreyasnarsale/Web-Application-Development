/**
 * ===================================================
 * WAD Project: Student Two Table Display
 * ===================================================
 * 
 * File: scripts.js
 * Purpose: Custom JavaScript functionality
 * 
 * This file can be extended with:
 * - Data filtering
 * - Search functionality
 * - Dynamic table updates
 * - Chart integration
 * 
 * ===================================================
 */

// Execute when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ Student Records Management System loaded successfully!');
    console.log('✓ DOM Content Loaded');
    
    // Initialize tooltips and popovers if needed
    initializeEventListeners();
});

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Add smooth scroll behavior
    addSmoothScrolling();
    
    // Log table data
    logTableData();
}

/**
 * Add smooth scrolling functionality
 */
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/**
 * Log table data to console for verification
 */
function logTableData() {
    console.log('=== Student Results Table ===');
    const resultRows = document.querySelectorAll('.result-row');
    resultRows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        console.log(`Student ${index + 1}: ${cells[1].textContent} - ${cells[2].textContent.trim()}`);
    });
    
    console.log('\n=== Student CGPA Table ===');
    const cgpaRows = document.querySelectorAll('.cgpa-row');
    cgpaRows.forEach((row, index) => {
        const cells = row.querySelectorAll('td');
        console.log(`Student ${index + 1}: ${cells[1].textContent} - CGPA: ${cells[2].textContent.trim()}`);
    });
}

/**
 * Optional: Function to search students
 * Can be used for future filtering functionality
 */
function searchStudents(searchTerm) {
    const resultRows = document.querySelectorAll('.result-row');
    const cgpaRows = document.querySelectorAll('.cgpa-row');
    
    const term = searchTerm.toLowerCase();
    
    resultRows.forEach(row => {
        const name = row.querySelectorAll('td')[1].textContent.toLowerCase();
        row.style.display = name.includes(term) ? '' : 'none';
    });
    
    cgpaRows.forEach(row => {
        const name = row.querySelectorAll('td')[1].textContent.toLowerCase();
        row.style.display = name.includes(term) ? '' : 'none';
    });
}

/**
 * Export console log messages
 */
console.log('%cStudent Records Management System', 'font-size: 14px; font-weight: bold; color: #3498db;');
console.log('%cVersion: 1.0.0', 'font-size: 12px; color: #7f8c8d;');
console.log('%cTech Stack: Node.js, Express.js, Bootstrap 5, HTML5, CSS3', 'font-size: 12px; color: #27ae60;');
