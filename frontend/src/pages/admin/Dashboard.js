import React from 'react';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography variant="h6">Total Students</Typography>
            <Typography variant="h3">1,234</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography variant="h6">Teachers</Typography>
            <Typography variant="h3">89</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography variant="h6">Applications</Typography>
            <Typography variant="h3">156</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography variant="h6">Revenue</Typography>
            <Typography variant="h3">$89K</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
