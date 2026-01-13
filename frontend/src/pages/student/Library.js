import React from 'react';
import { Container, Typography, Card, CardContent } from '@mui/material';

const Library = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Library
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1" color="text.secondary">
            No books currently issued
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Library;
