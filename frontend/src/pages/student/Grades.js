import React, { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Grid, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import studentService from '../../services/studentService';

const Grades = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      const data = await studentService.getGrades();
      setGrades(data.grades || []);
    } catch (error) {
      console.error('Error loading grades:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Grades
      </Typography>

      <Card>
        <CardContent>
          {loading ? (
            <Typography>Loading grades...</Typography>
          ) : grades.length === 0 ? (
            <Typography color="text.secondary">No grades available</Typography>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Subject</TableCell>
                  <TableCell>Exam Type</TableCell>
                  <TableCell>Marks Obtained</TableCell>
                  <TableCell>Max Marks</TableCell>
                  <TableCell>Grade</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {grades.map((grade, index) => (
                  <TableRow key={index}>
                    <TableCell>{grade.subject}</TableCell>
                    <TableCell>{grade.examType}</TableCell>
                    <TableCell>{grade.obtainedMarks}</TableCell>
                    <TableCell>{grade.maxMarks}</TableCell>
                    <TableCell>{grade.grade}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default Grades;
