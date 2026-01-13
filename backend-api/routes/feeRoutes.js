const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const feeController = require('../controllers/feeController');

// All routes require authentication
router.use(protect);

// Fee structures (admin only)
router.get('/structures', authorize('admin', 'superadmin'), feeController.getFeeStructures);
router.post('/structures', authorize('admin', 'superadmin'), feeController.createFeeStructure);
router.put('/structures/:id', authorize('admin', 'superadmin'), feeController.updateFeeStructure);

// Assign fees (admin only)
router.post('/assign', authorize('admin', 'superadmin'), feeController.assignFeesToStudents);

// Student fees
router.get('/students/:studentId', feeController.getStudentFees);
router.get('/students/:studentId/payments', feeController.getPaymentHistory);

// Payments
router.post('/payment/create-order', feeController.createPaymentOrder);
router.post('/payment/verify', feeController.verifyPayment);
router.get('/payment/:paymentId/receipt', feeController.generateReceipt);

// Reminders (admin only)
router.post('/reminders', authorize('admin', 'superadmin'), feeController.sendFeeReminder);

// Reports (admin only)
router.get('/reports', authorize('admin', 'superadmin'), feeController.getFeeReports);

module.exports = router;
