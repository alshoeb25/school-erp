import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const TimetableManagement = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Timetable Management</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Create and manage class timetables</Typography>
      </Paper>
    </Container>
  );
};

export default TimetableManagement;
