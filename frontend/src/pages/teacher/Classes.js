import React, { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Grid } from '@mui/material';
import teacherService from '../../services/teacherService';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const data = await teacherService.getClasses();
      setClasses(data.classes || []);
    } catch (error) {
      console.error('Error loading classes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Classes
      </Typography>

      {loading ? (
        <Typography>Loading classes...</Typography>
      ) : (
        <Grid container spacing={3}>
          {classes.length === 0 ? (
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography color="text.secondary">No classes assigned</Typography>
                </CardContent>
              </Card>
            </Grid>
          ) : (
            classes.map((classItem, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">
                      {classItem.className} - {classItem.section}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Subject: {classItem.subject}
                    </Typography>
                    <Typography variant="body2">
                      Students: {classItem.studentCount || 0}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      )}
    </Container>
  );
};

export default Classes;
