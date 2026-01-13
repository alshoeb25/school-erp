import React from 'react';
import { Container, Typography, Grid, Card, CardContent, Paper } from '@mui/material';

const ParentDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Parent Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Child's Progress</Typography>
              <Typography variant="h3">A-</Typography>
              <Typography color="textSecondary">Current Grade</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Attendance</Typography>
              <Typography variant="h3">93%</Typography>
              <Typography color="textSecondary">This Month</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Pending Fees</Typography>
              <Typography variant="h3">$250</Typography>
              <Typography color="textSecondary">Due Date: Jan 30</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ParentDashboard;
