import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const AdmissionManagement = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Admission Management</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Manage student admissions and applications</Typography>
      </Paper>
    </Container>
  );
};

export default AdmissionManagement;
