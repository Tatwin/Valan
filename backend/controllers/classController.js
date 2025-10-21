const Class = require('../models/Class');
const User = require('../models/User');

// @desc    Get all classes
// @route   GET /api/classes
// @access  Private
exports.getClasses = async (req, res) => {
  try {
    const { department, year, teacher } = req.query;
    
    let query = {};
    
    if (department) query.department = department;
    if (year) query.year = year;
    if (teacher) query.teacher = teacher;

    // If user is a teacher, only show their classes
    if (req.user.role === 'teacher') {
      query.teacher = req.user.id;
    }

    const classes = await Class.find(query)
      .populate('teacher', 'name email teacherId')
      .populate('students', 'name email studentId');

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single class
// @route   GET /api/classes/:id
// @access  Private
exports.getClass = async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id)
      .populate('teacher', 'name email teacherId department')
      .populate('students', 'name email studentId phoneNumber');

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    res.status(200).json({
      success: true,
      data: classData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new class
// @route   POST /api/classes
// @access  Private/Admin
exports.createClass = async (req, res) => {
  try {
    const { name, code, department, year, semester, teacher, schedule } = req.body;

    // Check if class code already exists
    const classExists = await Class.findOne({ code });
    if (classExists) {
      return res.status(400).json({
        success: false,
        message: 'Class code already exists'
      });
    }

    const newClass = await Class.create({
      name,
      code,
      department,
      year,
      semester,
      teacher,
      schedule
    });

    const populatedClass = await Class.findById(newClass._id)
      .populate('teacher', 'name email teacherId');

    res.status(201).json({
      success: true,
      data: populatedClass
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update class
// @route   PUT /api/classes/:id
// @access  Private/Admin
exports.updateClass = async (req, res) => {
  try {
    const classData = await Class.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('teacher', 'name email teacherId')
     .populate('students', 'name email studentId');

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    res.status(200).json({
      success: true,
      data: classData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete class
// @route   DELETE /api/classes/:id
// @access  Private/Admin
exports.deleteClass = async (req, res) => {
  try {
    const classData = await Class.findByIdAndDelete(req.params.id);

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    // Update students to remove class reference
    await User.updateMany(
      { class: req.params.id },
      { $unset: { class: 1 } }
    );

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add students to class
// @route   POST /api/classes/:id/students
// @access  Private/Admin
exports.addStudentsToClass = async (req, res) => {
  try {
    const { studentIds } = req.body;

    const classData = await Class.findById(req.params.id);

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    // Add students to class
    const uniqueStudents = [...new Set([...classData.students.map(s => s.toString()), ...studentIds])];
    classData.students = uniqueStudents;
    await classData.save();

    // Update students' class field
    await User.updateMany(
      { _id: { $in: studentIds } },
      { class: req.params.id }
    );

    const updatedClass = await Class.findById(req.params.id)
      .populate('teacher', 'name email teacherId')
      .populate('students', 'name email studentId');

    res.status(200).json({
      success: true,
      data: updatedClass
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove student from class
// @route   DELETE /api/classes/:id/students/:studentId
// @access  Private/Admin
exports.removeStudentFromClass = async (req, res) => {
  try {
    const classData = await Class.findByIdAndUpdate(
      req.params.id,
      { $pull: { students: req.params.studentId } },
      { new: true }
    ).populate('students', 'name email studentId');

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    // Update student's class field
    await User.findByIdAndUpdate(req.params.studentId, { $unset: { class: 1 } });

    res.status(200).json({
      success: true,
      data: classData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

