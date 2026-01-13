const { Book, LibraryTransaction, Student, Teacher, Fine } = require('../models');
const { Op } = require('sequelize');

// Get all books
exports.getBooks = async (req, res) => {
  try {
    const { search, category, status, page = 1, limit = 20 } = req.query;

    const where = {};
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { author: { [Op.like]: `%${search}%` } },
        { isbn: { [Op.like]: `%${search}%` } }
      ];
    }
    if (category) where.category = category;
    if (status) where.status = status;

    const offset = (page - 1) * limit;

    const { count, rows: books } = await Book.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['title', 'ASC']]
    });

    res.json({
      books,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get book by ID
exports.getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByPk(id, {
      include: [
        {
          model: LibraryTransaction,
          include: [Student, Teacher],
          limit: 10,
          order: [['issuedDate', 'DESC']]
        }
      ]
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add book (admin only)
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create({
      ...req.body,
      status: 'available',
      totalCopies: req.body.totalCopies || 1,
      availableCopies: req.body.totalCopies || 1
    });

    res.status(201).json({ message: 'Book added successfully', book });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update book
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByPk(id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    await book.update(req.body);
    res.json({ message: 'Book updated successfully', book });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete book
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByPk(id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if book has active transactions
    const activeTransactions = await LibraryTransaction.count({
      where: { bookId: id, status: 'issued' }
    });

    if (activeTransactions > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete book with active transactions' 
      });
    }

    await book.destroy();
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Issue book
exports.issueBook = async (req, res) => {
  try {
    const { bookId, borrowerId, borrowerType, dueDate } = req.body;

    // Check book availability
    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Book not available' });
    }

    // Check if user already has this book
    const existingTransaction = await LibraryTransaction.findOne({
      where: {
        bookId,
        borrowerId,
        borrowerType,
        status: 'issued'
      }
    });

    if (existingTransaction) {
      return res.status(400).json({ 
        message: 'User already has this book issued' 
      });
    }

    // Create transaction
    const transaction = await LibraryTransaction.create({
      bookId,
      borrowerId,
      borrowerType,
      issuedDate: new Date(),
      dueDate,
      status: 'issued',
      issuedBy: req.user.id
    });

    // Update book availability
    await book.update({
      availableCopies: book.availableCopies - 1,
      status: book.availableCopies - 1 === 0 ? 'unavailable' : 'available'
    });

    res.status(201).json({ 
      message: 'Book issued successfully', 
      transaction 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Return book
exports.returnBook = async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await LibraryTransaction.findByPk(transactionId, {
      include: [Book]
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.status !== 'issued') {
      return res.status(400).json({ message: 'Book already returned' });
    }

    const returnDate = new Date();
    const dueDate = new Date(transaction.dueDate);
    
    // Calculate fine if overdue
    let fineAmount = 0;
    if (returnDate > dueDate) {
      const daysLate = Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24));
      fineAmount = daysLate * 10; // Rs. 10 per day

      // Create fine record
      await Fine.create({
        transactionId: transaction.id,
        amount: fineAmount,
        reason: `Late return - ${daysLate} days overdue`,
        status: 'pending'
      });
    }

    // Update transaction
    await transaction.update({
      returnedDate: returnDate,
      status: 'returned',
      returnedTo: req.user.id
    });

    // Update book availability
    const book = transaction.Book;
    await book.update({
      availableCopies: book.availableCopies + 1,
      status: 'available'
    });

    res.json({ 
      message: 'Book returned successfully',
      transaction,
      fine: fineAmount > 0 ? { amount: fineAmount } : null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's borrowed books
exports.getUserBooks = async (req, res) => {
  try {
    const { borrowerId, borrowerType } = req.params;
    const { status = 'issued' } = req.query;

    const transactions = await LibraryTransaction.findAll({
      where: { borrowerId, borrowerType, status },
      include: [Book],
      order: [['issuedDate', 'DESC']]
    });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get transaction history
exports.getTransactionHistory = async (req, res) => {
  try {
    const { startDate, endDate, status } = req.query;

    const where = {};
    if (status) where.status = status;
    if (startDate && endDate) {
      where.issuedDate = {
        [Op.between]: [startDate, endDate]
      };
    }

    const transactions = await LibraryTransaction.findAll({
      where,
      include: [
        Book,
        { model: Student, as: 'Student', required: false },
        { model: Teacher, as: 'Teacher', required: false }
      ],
      order: [['issuedDate', 'DESC']]
    });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get overdue books
exports.getOverdueBooks = async (req, res) => {
  try {
    const overdueTransactions = await LibraryTransaction.findAll({
      where: {
        status: 'issued',
        dueDate: {
          [Op.lt]: new Date()
        }
      },
      include: [
        Book,
        { model: Student, as: 'Student', required: false },
        { model: Teacher, as: 'Teacher', required: false }
      ],
      order: [['dueDate', 'ASC']]
    });

    res.json(overdueTransactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get library statistics
exports.getStatistics = async (req, res) => {
  try {
    const totalBooks = await Book.count();
    const availableBooks = await Book.count({ where: { status: 'available' } });
    const issuedBooks = await LibraryTransaction.count({ where: { status: 'issued' } });
    const overdueBooks = await LibraryTransaction.count({
      where: {
        status: 'issued',
        dueDate: { [Op.lt]: new Date() }
      }
    });
    const totalFines = await Fine.sum('amount', { where: { status: 'pending' } });

    res.json({
      totalBooks,
      availableBooks,
      issuedBooks,
      overdueBooks,
      totalFinesPending: totalFines || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search books
exports.searchBooks = async (req, res) => {
  try {
    const { query } = req.query;

    const books = await Book.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.like]: `%${query}%` } },
          { author: { [Op.like]: `%${query}%` } },
          { isbn: { [Op.like]: `%${query}%` } },
          { category: { [Op.like]: `%${query}%` } },
          { publisher: { [Op.like]: `%${query}%` } }
        ]
      },
      limit: 50
    });

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;
