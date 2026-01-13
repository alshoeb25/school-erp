import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const TeacherReports = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Reports
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>View and generate student reports</Typography>
      </Paper>
    </Container>
  );
};

export default TeacherReports;
