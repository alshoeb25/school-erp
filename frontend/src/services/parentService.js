import api from './api';

const parentService = {
  // Dashboard
  getDashboard: async () => {
    const response = await api.get('/parent/dashboard');
    return response.data;
  },

  // Children
  getChildren: async () => {
    const response = await api.get('/parent/children');
    return response.data;
  },

  getChildProgress: async (studentId) => {
    const response = await api.get(`/parent/children/${studentId}/progress`);
    return response.data;
  },

  getChildAttendance: async (studentId, params) => {
    const response = await api.get(`/parent/children/${studentId}/attendance`, { params });
    return response.data;
  },

  getChildFees: async (studentId) => {
    const response = await api.get(`/parent/children/${studentId}/fees`);
    return response.data;
  },

  // Appointments
  createAppointment: async (appointmentData) => {
    const response = await api.post('/parent/appointments', appointmentData);
    return response.data;
  },

  getAppointments: async () => {
    const response = await api.get('/parent/appointments');
    return response.data;
  },

  // Leave requests
  submitLeaveRequest: async (leaveData) => {
    const response = await api.post('/parent/leave-requests', leaveData);
    return response.data;
  },
};

export default parentService;
