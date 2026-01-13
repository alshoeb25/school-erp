import api from './api';

const libraryService = {
  // Books
  getBooks: async (params) => {
    const response = await api.get('/library/books', { params });
    return response.data;
  },

  searchBooks: async (query) => {
    const response = await api.get('/library/books/search', { params: { query } });
    return response.data;
  },

  getBookById: async (id) => {
    const response = await api.get(`/library/books/${id}`);
    return response.data;
  },

  addBook: async (bookData) => {
    const response = await api.post('/library/books', bookData);
    return response.data;
  },

  updateBook: async (id, bookData) => {
    const response = await api.put(`/library/books/${id}`, bookData);
    return response.data;
  },

  deleteBook: async (id) => {
    const response = await api.delete(`/library/books/${id}`);
    return response.data;
  },

  // Transactions
  issueBook: async (issueData) => {
    const response = await api.post('/library/issue', issueData);
    return response.data;
  },

  returnBook: async (transactionId) => {
    const response = await api.post('/library/return', { transactionId });
    return response.data;
  },

  // User's books
  getUserBooks: async (borrowerType, borrowerId, params) => {
    const response = await api.get(`/library/user/${borrowerType}/${borrowerId}/books`, { params });
    return response.data;
  },

  // History and reports (admin)
  getTransactionHistory: async (params) => {
    const response = await api.get('/library/transactions', { params });
    return response.data;
  },

  getOverdueBooks: async () => {
    const response = await api.get('/library/overdue');
    return response.data;
  },

  getStatistics: async () => {
    const response = await api.get('/library/statistics');
    return response.data;
  },
};

export default libraryService;
