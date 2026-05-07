const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB before accepting API requests
connectDB();

// Middleware to parse JSON request bodies
app.use(express.json());

// Serve frontend files from public folder
app.use(express.static('public'));

app.get('/api', (req, res) => {
  res.json({
    message: 'College Admission Management API is running.',
    version: '1.0.0'
  });
});

// Base route for all student admission APIs
app.use('/api', studentRoutes);

// Fallback route for invalid URLs
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
