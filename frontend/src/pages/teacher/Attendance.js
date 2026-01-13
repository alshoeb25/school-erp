import React from 'react';
import { Container, Typography, Card, CardContent, Button, Grid } from '@mui/material';

const Attendance = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Mark Attendance
      </Typography>
      <Card>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography variant="body1" color="text.secondary">
                Select a class to mark attendance
              </Typography>
            </Grid>
            <Grid item>
              <Button variant="contained">Mark Attendance</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Attendance;
