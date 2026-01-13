const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const parentController = require('../controllers/parentController');

// All routes require authentication
router.use(protect);

// Dashboard
router.get('/dashboard', parentController.getDashboard);

// Children
router.get('/children', parentController.getChildren);
router.get('/children/:studentId/progress', parentController.getChildProgress);
router.get('/children/:studentId/attendance', parentController.getChildAttendance);
router.get('/children/:studentId/fees', parentController.getFees);

// Appointments
router.post('/appointments', parentController.createAppointment);
router.get('/appointments', parentController.getAppointments);

// Leave requests
router.post('/leave-requests', parentController.submitLeaveRequest);

module.exports = router;
