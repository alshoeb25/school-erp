import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const StudentManagement = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Student Management</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Manage student records and information</Typography>
      </Paper>
    </Container>
  );
};

export default StudentManagement;
