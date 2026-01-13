import api from './api';

const studentService = {
  // Dashboard
  getDashboard: async () => {
    const response = await api.get('/student/dashboard');
    return response.data;
  },

  // Profile
  getProfile: async () => {
    const response = await api.get('/student/profile');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/student/profile', data);
    return response.data;
  },

  // Assignments
  getAssignments: async () => {
    const response = await api.get('/student/assignments');
    return response.data;
  },

  submitAssignment: async (assignmentData) => {
    const response = await api.post('/student/assignments/submit', assignmentData);
    return response.data;
  },

  // Grades
  getGrades: async () => {
    const response = await api.get('/student/grades');
    return response.data;
  },

  // Attendance
  getAttendance: async () => {
    const response = await api.get('/student/attendance');
    return response.data;
  },
};

export default studentService;
