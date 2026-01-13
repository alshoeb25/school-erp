import React from 'react';
import { Container, Typography, Paper } from '@mui/material';

const ParentProgress = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Child's Progress</Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>View your child's academic progress and performance</Typography>
      </Paper>
    </Container>
  );
};

export default ParentProgress;
