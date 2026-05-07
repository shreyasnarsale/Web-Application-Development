const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  course: { type: String, required: true },
  address: { type: String },
  percentage: { type: Number, min: 0, max: 100 }
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
