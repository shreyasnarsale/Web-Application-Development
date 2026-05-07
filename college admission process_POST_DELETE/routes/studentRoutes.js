const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');

router.post('/', controller.createStudent);
router.delete('/:id', controller.deleteStudent);

// extra routes for testing
router.get('/', controller.getAllStudents);
router.get('/:id', controller.getStudentById);

module.exports = router;
