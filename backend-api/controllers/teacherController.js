const { Teacher, Student, Class, Section, Assignment, Grade, Attendance } = require('../models');

// Get teacher dashboard
exports.getDashboard = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    // Get assigned classes
    const classes = await Class.findAll({
      where: { schoolId: teacher.schoolId }
    });

    // Get today's schedule
    const today = new Date().toISOString().split('T')[0];

    // Count pending grading
    const pendingGrading = await Assignment.count({
      where: { teacherId: teacher.id, status: 'pending_grading' }
    });

    // Count total students
    const totalStudents = await Student.count({
      where: { schoolId: teacher.schoolId }
    });

    res.json({
      teacher,
      classes,
      pendingGrading,
      totalStudents,
      todaySchedule: []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get teacher's classes
exports.getClasses = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    const classes = await Class.findAll({
      where: { schoolId: teacher.schoolId },
      include: [Section]
    });

    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get class students
exports.getClassStudents = async (req, res) => {
  try {
    const { classId, sectionId } = req.params;

    const students = await Student.findAll({
      where: { 
        currentClassId: classId,
        currentSectionId: sectionId 
      },
      include: [User]
    });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create assignment
exports.createAssignment = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    const assignment = await Assignment.create({
      ...req.body,
      teacherId: teacher.id
    });

    res.status(201).json({ message: 'Assignment created successfully', assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get assignments
exports.getAssignments = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    const assignments = await Assignment.findAll({
      where: { teacherId: teacher.id },
      order: [['dueDate', 'DESC']]
    });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { classId, sectionId, date, attendanceData } = req.body;
    
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    // attendanceData format: [{ studentId, status }]
    const attendanceRecords = attendanceData.map(record => ({
      ...record,
      classId,
      sectionId,
      date,
      markedBy: teacher.id
    }));

    await Attendance.bulkCreate(attendanceRecords);

    res.json({ message: 'Attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance records
exports.getAttendance = async (req, res) => {
  try {
    const { classId, sectionId, startDate, endDate } = req.query;

    const where = { classId, sectionId };
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate]
      };
    }

    const attendance = await Attendance.findAll({
      where,
      include: [Student],
      order: [['date', 'DESC']]
    });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Grade assignment
exports.gradeAssignment = async (req, res) => {
  try {
    const { submissionId, grade, feedback } = req.body;

    const submission = await AssignmentSubmission.findByPk(submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    await submission.update({
      grade,
      feedback,
      gradedAt: new Date(),
      status: 'graded'
    });

    res.json({ message: 'Assignment graded successfully', submission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add grades
exports.addGrade = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({
      where: { userId: req.user.id }
    });

    const grade = await Grade.create({
      ...req.body,
      gradedBy: teacher.id
    });

    res.status(201).json({ message: 'Grade added successfully', grade });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate report
exports.generateReport = async (req, res) => {
  try {
    const { classId, sectionId, reportType } = req.query;

    // Generate report based on type
    let report = {};

    if (reportType === 'attendance') {
      const attendance = await Attendance.findAll({
        where: { classId, sectionId },
        include: [Student]
      });
      report = { type: 'attendance', data: attendance };
    } else if (reportType === 'grades') {
      const grades = await Grade.findAll({
        where: { classId, sectionId },
        include: [Student]
      });
      report = { type: 'grades', data: grades };
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;
