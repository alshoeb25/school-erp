import React, { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Grid, Chip, Button } from '@mui/material';
import studentService from '../../services/studentService';

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    try {
      const data = await studentService.getAssignments();
      setAssignments(data.assignments || []);
    } catch (error) {
      console.error('Error loading assignments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Assignments
      </Typography>

      {loading ? (
        <Typography>Loading assignments...</Typography>
      ) : (
        <Grid container spacing={3}>
          {assignments.length === 0 ? (
            <Grid item xs={12}>
              <Typography color="text.secondary">No assignments found</Typography>
            </Grid>
          ) : (
            assignments.map((assignment) => (
              <Grid item xs={12} md={6} key={assignment.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {assignment.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {assignment.description}
                    </Typography>
                    <Typography variant="body2">
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </Typography>
                    <Chip
                      label={assignment.status || 'Pending'}
                      color={assignment.status === 'submitted' ? 'success' : 'warning'}
                      size="small"
                      sx={{ mt: 1 }}
                    />
                    <Button variant="outlined" size="small" sx={{ ml: 2, mt: 1 }}>
                      View Details
                    </Button>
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

export default Assignments;
