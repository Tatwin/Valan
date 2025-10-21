const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a class name'],
    trim: true
  },
  code: {
    type: String,
    required: [true, 'Please provide a class code'],
    unique: true,
    uppercase: true
  },
  department: {
    type: String,
    required: [true, 'Please provide a department'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Please provide a year'],
    min: 1,
    max: 4
  },
  semester: {
    type: Number,
    required: [true, 'Please provide a semester'],
    min: 1,
    max: 2
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  schedule: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    startTime: String,
    endTime: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Class', classSchema);

