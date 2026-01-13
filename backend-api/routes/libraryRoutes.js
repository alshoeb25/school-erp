const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const libraryController = require('../controllers/libraryController');

// All routes require authentication
router.use(protect);

// Books
router.get('/books', libraryController.getBooks);
router.get('/books/search', libraryController.searchBooks);
router.get('/books/:id', libraryController.getBookById);

// Admin only routes
router.post('/books', authorize('admin', 'superadmin', 'librarian'), libraryController.addBook);
router.put('/books/:id', authorize('admin', 'superadmin', 'librarian'), libraryController.updateBook);
router.delete('/books/:id', authorize('admin', 'superadmin', 'librarian'), libraryController.deleteBook);

// Transactions
router.post('/issue', authorize('admin', 'superadmin', 'librarian'), libraryController.issueBook);
router.post('/return', authorize('admin', 'superadmin', 'librarian'), libraryController.returnBook);

// User's books
router.get('/user/:borrowerType/:borrowerId/books', libraryController.getUserBooks);

// History and reports
router.get('/transactions', authorize('admin', 'superadmin', 'librarian'), libraryController.getTransactionHistory);
router.get('/overdue', authorize('admin', 'superadmin', 'librarian'), libraryController.getOverdueBooks);
router.get('/statistics', authorize('admin', 'superadmin', 'librarian'), libraryController.getStatistics);

module.exports = router;
