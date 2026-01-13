import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const ParentAttendance = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Attendance Records</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>View your child's attendance history</Typography>
      </Paper>
    </Container>
  );
};

export default ParentAttendance;
