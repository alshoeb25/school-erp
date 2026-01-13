const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const teacherController = require('../controllers/teacherController');

// All routes require authentication
router.use(protect);

// Dashboard
router.get('/dashboard', teacherController.getDashboard);

// Classes
router.get('/classes', teacherController.getClasses);
router.get('/classes/:classId/sections/:sectionId/students', teacherController.getClassStudents);

// Assignments
router.get('/assignments', teacherController.getAssignments);
router.post('/assignments', teacherController.createAssignment);
router.post('/assignments/grade', teacherController.gradeAssignment);

// Attendance
router.post('/attendance', teacherController.markAttendance);
router.get('/attendance', teacherController.getAttendance);

// Grades
router.post('/grades', teacherController.addGrade);

// Reports
router.get('/reports', teacherController.generateReport);

module.exports = router;
