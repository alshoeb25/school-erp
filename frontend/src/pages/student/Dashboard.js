import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Assignment,
  School,
  Grade,
  EventNote,
  TrendingUp,
} from '@mui/icons-material';
import api from '../../services/api';

const StudentDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    student: null,
    assignments: [],
    upcomingTests: [],
    recentGrades: [],
    attendance: { present: 0, total: 0 },
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // TODO: Implement API call when backend is ready
      // const response = await api.get('/student/dashboard');
      // setDashboardData(response.data);
      
      // Mock data for now
      setDashboardData({
        student: {
          name: 'John Doe',
          class: '10th Grade',
          section: 'A',
          rollNumber: '2024001',
        },
        assignments: [
          { id: 1, subject: 'Mathematics', title: 'Algebra Assignment', dueDate: '2024-01-20', status: 'pending' },
          { id: 2, subject: 'Science', title: 'Chemistry Lab Report', dueDate: '2024-01-22', status: 'submitted' },
        ],
        upcomingTests: [
          { id: 1, subject: 'English', date: '2024-01-25', type: 'Unit Test' },
          { id: 2, subject: 'History', date: '2024-01-28', type: 'Quiz' },
        ],
        recentGrades: [
          { subject: 'Mathematics', grade: 'A', percentage: 92 },
          { subject: 'Science', grade: 'A-', percentage: 88 },
          { subject: 'English', grade: 'B+', percentage: 85 },
        ],
        attendance: { present: 42, total: 45 },
      });
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <LinearProgress />;
  }

  const attendancePercentage = (dashboardData.attendance.present / dashboardData.attendance.total) * 100;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Student Dashboard
      </Typography>

      {/* Student Info Card */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}>
              {dashboardData.student?.name?.charAt(0)}
            </Avatar>
          </Grid>
          <Grid item xs>
            <Typography variant="h5">{dashboardData.student?.name}</Typography>
            <Typography color="textSecondary">
              Class: {dashboardData.student?.class} - Section {dashboardData.student?.section}
            </Typography>
            <Typography color="textSecondary">
              Roll Number: {dashboardData.student?.rollNumber}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Assignment color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Assignments</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.assignments.length}</Typography>
              <Typography color="textSecondary" variant="body2">
                Pending & Submitted
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <School color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">Attendance</Typography>
              </Box>
              <Typography variant="h3">{attendancePercentage.toFixed(0)}%</Typography>
              <Typography color="textSecondary" variant="body2">
                {dashboardData.attendance.present}/{dashboardData.attendance.total} days
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <EventNote color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">Upcoming Tests</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.upcomingTests.length}</Typography>
              <Typography color="textSecondary" variant="body2">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <TrendingUp color="info" sx={{ mr: 1 }} />
                <Typography variant="h6">Average Grade</Typography>
              </Box>
              <Typography variant="h3">A-</Typography>
              <Typography color="textSecondary" variant="body2">
                88.3% Overall
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Pending Assignments */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Pending Assignments
              </Typography>
              <List>
                {dashboardData.assignments
                  .filter((a) => a.status === 'pending')
                  .map((assignment) => (
                    <ListItem key={assignment.id}>
                      <ListItemText
                        primary={assignment.title}
                        secondary={`${assignment.subject} - Due: ${assignment.dueDate}`}
                      />
                      <Chip label="Pending" color="warning" size="small" />
                    </ListItem>
                  ))}
                {dashboardData.assignments.filter((a) => a.status === 'pending').length === 0 && (
                  <Typography color="textSecondary">No pending assignments</Typography>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Tests */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upcoming Tests
              </Typography>
              <List>
                {dashboardData.upcomingTests.map((test) => (
                  <ListItem key={test.id}>
                    <ListItemText
                      primary={test.subject}
                      secondary={`${test.type} - ${test.date}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Grades */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Grades
              </Typography>
              <Grid container spacing={2}>
                {dashboardData.recentGrades.map((grade, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Paper sx={{ p: 2 }}>
                      <Typography variant="subtitle1">{grade.subject}</Typography>
                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h4" color="primary">
                          {grade.grade}
                        </Typography>
                        <Typography variant="h6" color="textSecondary">
                          {grade.percentage}%
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default StudentDashboard;
