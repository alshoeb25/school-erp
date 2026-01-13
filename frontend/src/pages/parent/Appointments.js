import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const ParentAppointments = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Appointments</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>Schedule appointments with teachers</Typography>
      </Paper>
    </Container>
  );
};

export default ParentAppointments;
