import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  LinearProgress,
} from '@mui/material';
import {
  People,
  Assignment,
  Grade,
  Schedule,
} from '@mui/icons-material';

const TeacherDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    classes: [],
    todaySchedule: [],
    pendingGrading: 0,
    totalStudents: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // Mock data
      setDashboardData({
        classes: [
          { id: 1, name: '10th Grade - A', subject: 'Mathematics', students: 35 },
          { id: 2, name: '10th Grade - B', subject: 'Mathematics', students: 32 },
        ],
        todaySchedule: [
          { period: 1, time: '9:00 AM', class: '10th A', subject: 'Mathematics' },
          { period: 3, time: '11:00 AM', class: '10th B', subject: 'Mathematics' },
        ],
        pendingGrading: 12,
        totalStudents: 67,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Teacher Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <People color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Students</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.totalStudents}</Typography>
              <Typography color="textSecondary" variant="body2">
                Total students
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Assignment color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">Classes</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.classes.length}</Typography>
              <Typography color="textSecondary" variant="body2">
                Assigned classes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Grade color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">Pending</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.pendingGrading}</Typography>
              <Typography color="textSecondary" variant="body2">
                To be graded
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={1}>
                <Schedule color="info" sx={{ mr: 1 }} />
                <Typography variant="h6">Today</Typography>
              </Box>
              <Typography variant="h3">{dashboardData.todaySchedule.length}</Typography>
              <Typography color="textSecondary" variant="body2">
                Classes today
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Today's Schedule
              </Typography>
              <List>
                {dashboardData.todaySchedule.map((schedule) => (
                  <ListItem key={schedule.period}>
                    <ListItemText
                      primary={`Period ${schedule.period} - ${schedule.time}`}
                      secondary={`${schedule.class} - ${schedule.subject}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                My Classes
              </Typography>
              <List>
                {dashboardData.classes.map((cls) => (
                  <ListItem key={cls.id}>
                    <ListItemText
                      primary={cls.name}
                      secondary={`${cls.subject} - ${cls.students} students`}
                    />
                    <Button variant="outlined" size="small">
                      View
                    </Button>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default TeacherDashboard;
