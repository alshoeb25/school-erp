import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const SuperAdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Super Admin Dashboard</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>System-wide administration and management</Typography>
      </Paper>
    </Container>
  );
};

export default SuperAdminDashboard;
