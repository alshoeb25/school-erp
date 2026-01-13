const express = require('express');
const router = express.Router();
const admissionController = require('../controllers/admissionController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.post(
  '/apply',
  upload.fields([
    { name: 'fatherSalarySlip', maxCount: 1 },
    { name: 'motherSalarySlip', maxCount: 1 },
    { name: 'childPhoto', maxCount: 1 },
    { name: 'childIdProof', maxCount: 1 },
    { name: 'reportCard', maxCount: 1 },
  ]),
  admissionController.submitApplication
);

router.post('/payment/verify', admissionController.verifyPayment);

// Protected routes - Admin only
router.use(protect);
router.use(authorize('admin', 'superadmin', 'head_of_school'));

router.get('/applications', admissionController.getAllApplications);
router.get('/application/:id', admissionController.getApplicationById);
router.put('/application/:id', admissionController.updateApplication);
router.post('/evaluate/:id', admissionController.evaluateApplication);
router.post('/confirm/:id', admissionController.confirmAdmission);
router.get('/dashboard-stats', admissionController.getDashboardStats);
router.get('/merit-list/:classGrade', admissionController.generateMeritList);

module.exports = router;
