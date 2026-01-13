import api from './api';

const feeService = {
  // Fee structures (admin)
  getFeeStructures: async (params) => {
    const response = await api.get('/fees/structures', { params });
    return response.data;
  },

  createFeeStructure: async (data) => {
    const response = await api.post('/fees/structures', data);
    return response.data;
  },

  updateFeeStructure: async (id, data) => {
    const response = await api.put(`/fees/structures/${id}`, data);
    return response.data;
  },

  // Assign fees
  assignFeesToStudents: async (data) => {
    const response = await api.post('/fees/assign', data);
    return response.data;
  },

  // Student fees
  getStudentFees: async (studentId, params) => {
    const response = await api.get(`/fees/students/${studentId}`, { params });
    return response.data;
  },

  getPaymentHistory: async (studentId, params) => {
    const response = await api.get(`/fees/students/${studentId}/payments`, { params });
    return response.data;
  },

  // Payments
  createPaymentOrder: async (data) => {
    const response = await api.post('/fees/payment/create-order', data);
    return response.data;
  },

  verifyPayment: async (data) => {
    const response = await api.post('/fees/payment/verify', data);
    return response.data;
  },

  generateReceipt: async (paymentId) => {
    const response = await api.get(`/fees/payment/${paymentId}/receipt`);
    return response.data;
  },

  // Reminders (admin)
  sendFeeReminders: async (studentIds) => {
    const response = await api.post('/fees/reminders', { studentIds });
    return response.data;
  },

  // Reports (admin)
  getFeeReports: async (params) => {
    const response = await api.get('/fees/reports', { params });
    return response.data;
  },

  // Helper: Load Razorpay script
  loadRazorpayScript: () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  },

  // Helper: Process payment with Razorpay
  processPayment: async (orderData, studentFeeId) => {
    const res = await feeService.loadRazorpayScript();
    if (!res) {
      throw new Error('Razorpay SDK failed to load');
    }

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'School ERP',
      description: 'Fee Payment',
      order_id: orderData.id,
      handler: async function (response) {
        try {
          const result = await feeService.verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          return result;
        } catch (error) {
          throw error;
        }
      },
      prefill: {
        name: '',
        email: '',
        contact: '',
      },
      theme: {
        color: '#1976d2',
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  },
};

export default feeService;
