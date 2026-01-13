import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout
import Layout from './components/layout/Layout';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import AdmissionForm from './pages/public/AdmissionForm';
import Login from './pages/auth/Login';
import EnhancedLogin from './pages/auth/EnhancedLogin';
import Register from './pages/auth/Register';

// Protected Routes
import ProtectedRoute from './components/auth/ProtectedRoute';

// Dashboards
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';
import ParentDashboard from './pages/parent/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import SuperAdminDashboard from './pages/superadmin/Dashboard';

// Student Pages
import StudentAssignments from './pages/student/Assignments';
import StudentTests from './pages/student/Tests';
import StudentGrades from './pages/student/Grades';
import StudentAttendance from './pages/student/Attendance';
import StudentLibrary from './pages/student/Library';

// Teacher Pages
import TeacherClasses from './pages/teacher/Classes';
import TeacherAttendance from './pages/teacher/Attendance';
import TeacherAssignments from './pages/teacher/Assignments';
import TeacherGrading from './pages/teacher/Grading';
import TeacherReports from './pages/teacher/Reports';

// Parent Pages
import ParentProgress from './pages/parent/Progress';
import ParentAttendance from './pages/parent/Attendance';
import ParentFees from './pages/parent/Fees';
import ParentAppointments from './pages/parent/Appointments';

// Admin Pages
import AdmissionManagement from './pages/admin/AdmissionManagement';
import StudentManagement from './pages/admin/StudentManagement';
import TeacherManagement from './pages/admin/TeacherManagement';
import FeeManagement from './pages/admin/FeeManagement';
import TimetableManagement from './pages/admin/TimetableManagement';

function App() {
  return (
    <Layout>
      <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/admission" element={<AdmissionForm />} />
            <Route path="/login" element={<EnhancedLogin />} />
            <Route path="/login-old" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/assignments"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentAssignments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/tests"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentTests />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/grades"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentGrades />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/attendance"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentAttendance />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/library"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentLibrary />
                </ProtectedRoute>
              }
            />

            {/* Teacher Routes */}
            <Route
              path="/teacher/dashboard"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/classes"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherClasses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/attendance"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherAttendance />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/assignments"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherAssignments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/grading"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherGrading />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/reports"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherReports />
                </ProtectedRoute>
              }
            />

            {/* Parent Routes */}
            <Route
              path="/parent/dashboard"
              element={
                <ProtectedRoute allowedRoles={['parent']}>
                  <ParentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/progress"
              element={
                <ProtectedRoute allowedRoles={['parent']}>
                  <ParentProgress />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/attendance"
              element={
                <ProtectedRoute allowedRoles={['parent']}>
                  <ParentAttendance />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/fees"
              element={
                <ProtectedRoute allowedRoles={['parent']}>
                  <ParentFees />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/appointments"
              element={
                <ProtectedRoute allowedRoles={['parent']}>
                  <ParentAppointments />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/admissions"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <AdmissionManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/students"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <StudentManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/teachers"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <TeacherManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/fees"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <FeeManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/timetable"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin', 'head_of_school', 'department_head']}>
                  <TimetableManagement />
                </ProtectedRoute>
              }
            />

            {/* Super Admin Routes */}
            <Route
              path="/superadmin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <SuperAdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Alternative routes for admin user types with underscores */}
            <Route
              path="/super_admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/head_of_school/dashboard"
              element={
                <ProtectedRoute allowedRoles={['head_of_school']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/department_head/dashboard"
              element={
                <ProtectedRoute allowedRoles={['department_head']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Layout>
  );
}

export default App;
