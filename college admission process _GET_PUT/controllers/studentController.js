const mongoose = require('mongoose');
const Student = require('../models/Student');

// Create Student
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Student admission record created successfully.',
      data: student
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Failed to create student record.',
      error: error.message
    });
  }
};

// Get All Students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch student records.',
      error: error.message
    });
  }
};

// Get Student By ID
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.'
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch student record.',
      error: error.message
    });
  }
};

// Update Student (PUT)
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.'
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found for update.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student record updated successfully.',
      data: updatedStudent
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Failed to update student record.',
      error: error.message
    });
  }
};

// Delete Student
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format.'
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found for deletion.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student record deleted successfully.',
      data: deletedStudent
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to delete student record.',
      error: error.message
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
