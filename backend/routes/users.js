const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getStudentsByClass,
  getTeachers
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', authorize('admin', 'teacher'), getUsers);
router.get('/teachers', authorize('admin'), getTeachers);
router.get('/students/class/:classId', authorize('admin', 'teacher'), getStudentsByClass);
router.get('/:id', getUser);
router.put('/:id', authorize('admin'), updateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;

