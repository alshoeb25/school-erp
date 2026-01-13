const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const studentController = require('../controllers/studentController');

// All routes require authentication
router.use(protect);

// Dashboard
router.get('/dashboard', studentController.getDashboard);

// Profile
router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);

// Assignments
router.get('/assignments', studentController.getAssignments);
router.post('/assignments/submit', studentController.submitAssignment);

// Grades
router.get('/grades', studentController.getGrades);

// Attendance
router.get('/attendance', studentController.getAttendance);

module.exports = router;
