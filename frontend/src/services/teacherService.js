import api from './api';

const teacherService = {
  // Dashboard
  getDashboard: async () => {
    const response = await api.get('/teacher/dashboard');
    return response.data;
  },

  // Classes
  getClasses: async () => {
    const response = await api.get('/teacher/classes');
    return response.data;
  },

  getClassStudents: async (classId, sectionId) => {
    const response = await api.get(`/teacher/classes/${classId}/sections/${sectionId}/students`);
    return response.data;
  },

  // Assignments
  getAssignments: async () => {
    const response = await api.get('/teacher/assignments');
    return response.data;
  },

  createAssignment: async (assignmentData) => {
    const response = await api.post('/teacher/assignments', assignmentData);
    return response.data;
  },

  gradeAssignment: async (gradeData) => {
    const response = await api.post('/teacher/assignments/grade', gradeData);
    return response.data;
  },

  // Attendance
  markAttendance: async (attendanceData) => {
    const response = await api.post('/teacher/attendance', attendanceData);
    return response.data;
  },

  getAttendance: async (params) => {
    const response = await api.get('/teacher/attendance', { params });
    return response.data;
  },

  // Grades
  addGrade: async (gradeData) => {
    const response = await api.post('/teacher/grades', gradeData);
    return response.data;
  },

  // Reports
  generateReport: async (params) => {
    const response = await api.get('/teacher/reports', { params });
    return response.data;
  },
};

export default teacherService;
