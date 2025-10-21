const Attendance = require('../models/Attendance');
const Class = require('../models/Class');
const User = require('../models/User');
const QRCode = require('qrcode');

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private/Teacher
exports.markAttendance = async (req, res) => {
  try {
    const { classId, date, records, sessionNotes } = req.body;

    // Check if class exists
    const classData = await Class.findById(classId);
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    // Check if teacher is authorized for this class
    if (req.user.role === 'teacher' && classData.teacher.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to mark attendance for this class'
      });
    }

    // Check if attendance already exists for this date
    const existingAttendance = await Attendance.findOne({
      class: classId,
      date: new Date(date).setHours(0, 0, 0, 0)
    });

    if (existingAttendance) {
      // Update existing attendance
      existingAttendance.records = records;
      existingAttendance.sessionNotes = sessionNotes;
      await existingAttendance.save();

      const populatedAttendance = await Attendance.findById(existingAttendance._id)
        .populate('class', 'name code')
        .populate('teacher', 'name email')
        .populate('records.student', 'name email studentId');

      return res.status(200).json({
        success: true,
        data: populatedAttendance
      });
    }

    // Create new attendance record
    const attendance = await Attendance.create({
      class: classId,
      date: new Date(date).setHours(0, 0, 0, 0),
      teacher: req.user.id,
      records,
      sessionNotes
    });

    const populatedAttendance = await Attendance.findById(attendance._id)
      .populate('class', 'name code')
      .populate('teacher', 'name email')
      .populate('records.student', 'name email studentId');

    res.status(201).json({
      success: true,
      data: populatedAttendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get attendance records
// @route   GET /api/attendance
// @access  Private
exports.getAttendanceRecords = async (req, res) => {
  try {
    const { classId, startDate, endDate, studentId } = req.query;

    let query = {};

    if (classId) query.class = classId;
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // If user is teacher, only show their classes
    if (req.user.role === 'teacher') {
      query.teacher = req.user.id;
    }

    let attendance = await Attendance.find(query)
      .populate('class', 'name code department')
      .populate('teacher', 'name email')
      .populate('records.student', 'name email studentId')
      .sort({ date: -1 });

    // Filter by student if provided
    if (studentId) {
      attendance = attendance.map(record => ({
        ...record.toObject(),
        records: record.records.filter(r => r.student._id.toString() === studentId)
      })).filter(record => record.records.length > 0);
    }

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get attendance by ID
// @route   GET /api/attendance/:id
// @access  Private
exports.getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id)
      .populate('class', 'name code department')
      .populate('teacher', 'name email')
      .populate('records.student', 'name email studentId phoneNumber');

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get student's attendance summary
// @route   GET /api/attendance/student/:studentId/summary
// @access  Private/Student/Teacher/Admin
exports.getStudentAttendanceSummary = async (req, res) => {
  try {
    const studentId = req.params.studentId;

    // Check authorization
    if (req.user.role === 'student' && req.user.id !== studentId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this attendance summary'
      });
    }

    const student = await User.findById(studentId).populate('class');
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Get all attendance records for the student
    const attendanceRecords = await Attendance.find({
      'records.student': studentId
    }).populate('class', 'name code');

    // Calculate statistics
    let totalClasses = 0;
    let present = 0;
    let absent = 0;
    let late = 0;
    let excused = 0;

    const detailedRecords = [];

    attendanceRecords.forEach(record => {
      const studentRecord = record.records.find(r => r.student.toString() === studentId);
      if (studentRecord) {
        totalClasses++;
        detailedRecords.push({
          date: record.date,
          class: record.class,
          status: studentRecord.status,
          remarks: studentRecord.remarks
        });

        switch (studentRecord.status) {
          case 'present':
            present++;
            break;
          case 'absent':
            absent++;
            break;
          case 'late':
            late++;
            break;
          case 'excused':
            excused++;
            break;
        }
      }
    });

    const attendancePercentage = totalClasses > 0 ? ((present + late) / totalClasses * 100).toFixed(2) : 0;

    res.status(200).json({
      success: true,
      data: {
        student: {
          _id: student._id,
          name: student.name,
          studentId: student.studentId,
          class: student.class
        },
        summary: {
          totalClasses,
          present,
          absent,
          late,
          excused,
          attendancePercentage
        },
        records: detailedRecords.sort((a, b) => new Date(b.date) - new Date(a.date))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get class attendance summary
// @route   GET /api/attendance/class/:classId/summary
// @access  Private/Teacher/Admin
exports.getClassAttendanceSummary = async (req, res) => {
  try {
    const classId = req.params.classId;
    const { startDate, endDate } = req.query;

    const classData = await Class.findById(classId).populate('students', 'name email studentId');
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    let query = { class: classId };
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendanceRecords = await Attendance.find(query);

    // Calculate per-student statistics
    const studentStats = classData.students.map(student => {
      let total = 0;
      let present = 0;
      let absent = 0;
      let late = 0;
      let excused = 0;

      attendanceRecords.forEach(record => {
        const studentRecord = record.records.find(r => r.student.toString() === student._id.toString());
        if (studentRecord) {
          total++;
          switch (studentRecord.status) {
            case 'present':
              present++;
              break;
            case 'absent':
              absent++;
              break;
            case 'late':
              late++;
              break;
            case 'excused':
              excused++;
              break;
          }
        }
      });

      const percentage = total > 0 ? ((present + late) / total * 100).toFixed(2) : 0;

      return {
        student: {
          _id: student._id,
          name: student.name,
          studentId: student.studentId,
          email: student.email
        },
        total,
        present,
        absent,
        late,
        excused,
        percentage
      };
    });

    res.status(200).json({
      success: true,
      data: {
        class: {
          _id: classData._id,
          name: classData.name,
          code: classData.code
        },
        totalSessions: attendanceRecords.length,
        studentStats: studentStats.sort((a, b) => b.percentage - a.percentage)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Generate QR code for attendance
// @route   POST /api/attendance/qr/generate
// @access  Private/Teacher
exports.generateQRCode = async (req, res) => {
  try {
    const { classId, date } = req.body;

    const attendanceData = {
      classId,
      date,
      teacherId: req.user.id,
      timestamp: Date.now()
    };

    const qrString = JSON.stringify(attendanceData);
    const qrCode = await QRCode.toDataURL(qrString);

    // Set expiry time (15 minutes)
    const expiryTime = new Date(Date.now() + 15 * 60 * 1000);

    res.status(200).json({
      success: true,
      data: {
        qrCode,
        expiryTime,
        attendanceData
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Mark attendance via QR code
// @route   POST /api/attendance/qr/scan
// @access  Private/Student
exports.scanQRCode = async (req, res) => {
  try {
    const { qrData } = req.body;
    const studentId = req.user.id;

    const { classId, date, timestamp } = JSON.parse(qrData);

    // Check if QR code is expired (15 minutes)
    if (Date.now() - timestamp > 15 * 60 * 1000) {
      return res.status(400).json({
        success: false,
        message: 'QR code has expired'
      });
    }

    // Find or create attendance record
    let attendance = await Attendance.findOne({
      class: classId,
      date: new Date(date).setHours(0, 0, 0, 0)
    });

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance session not found'
      });
    }

    // Check if student already marked
    const existingRecord = attendance.records.find(r => r.student.toString() === studentId);
    
    if (existingRecord) {
      return res.status(400).json({
        success: false,
        message: 'Attendance already marked for this session'
      });
    }

    // Add student attendance
    attendance.records.push({
      student: studentId,
      status: 'present',
      remarks: 'Marked via QR code',
      markedAt: Date.now()
    });

    await attendance.save();

    res.status(200).json({
      success: true,
      message: 'Attendance marked successfully',
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

