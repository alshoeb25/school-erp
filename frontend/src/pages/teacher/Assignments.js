import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const TeacherAssignments = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Assignments Management
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Create and manage assignments for your classes</Typography>
      </Paper>
    </Container>
  );
};

export default TeacherAssignments;
