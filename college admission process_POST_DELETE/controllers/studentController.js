const Student = require('../models/Student');

exports.createStudent = async (req, res, next) => {
  try {
    const { name, email, mobile, course, address, percentage } = req.body;
    if (!name || !email || !mobile || !course) {
      return res.status(400).json({ error: 'name, email, mobile and course are required' });
    }
    const existing = await Student.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Student with this email already exists' });

    const student = new Student({ name, email, mobile, course, address, percentage });
    await student.save();
    res.status(201).json({ message: 'Student created successfully', student });
  } catch (err) {
    next(err);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted successfully', student: deleted });
  } catch (err) {
    next(err);
  }
};

// Additional helpers for completeness
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ students });
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ student });
  } catch (err) {
    next(err);
  }
};
