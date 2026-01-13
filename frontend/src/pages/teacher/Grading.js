import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const TeacherGrading = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Grading
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Grade student assignments and tests</Typography>
      </Paper>
    </Container>
  );
};

export default TeacherGrading;
