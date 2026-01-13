import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const ParentFees = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Fee Management</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>View and pay school fees</Typography>
      </Paper>
    </Container>
  );
};

export default ParentFees;
