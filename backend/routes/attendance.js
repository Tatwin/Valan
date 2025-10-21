const express = require('express');
const router = express.Router();
const {
  markAttendance,
  getAttendanceRecords,
  getAttendance,
  getStudentAttendanceSummary,
  getClassAttendanceSummary,
  generateQRCode,
  scanQRCode
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAttendanceRecords)
  .post(authorize('teacher', 'admin'), markAttendance);

router.get('/:id', getAttendance);
router.get('/student/:studentId/summary', getStudentAttendanceSummary);
router.get('/class/:classId/summary', authorize('teacher', 'admin'), getClassAttendanceSummary);

// QR Code routes
router.post('/qr/generate', authorize('teacher', 'admin'), generateQRCode);
router.post('/qr/scan', authorize('student'), scanQRCode);

module.exports = router;

