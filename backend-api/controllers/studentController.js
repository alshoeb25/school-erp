const { Student, User, Class, Section, Grade, Attendance, Assignment } = require('../models');

// Get student dashboard
exports.getDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id },
      include: [
        { model: Class, as: 'currentClass' },
        { model: Section, as: 'currentSection' }
      ]
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Get assignments
    const assignments = await Assignment.findAll({
      where: { classId: student.currentClassId },
      limit: 10,
      order: [['dueDate', 'ASC']]
    });

    // Get recent grades
    const grades = await Grade.findAll({
      where: { studentId: student.id },
      limit: 5,
      order: [['createdAt', 'DESC']]
    });

    // Get attendance
    const attendance = await Attendance.findAll({
      where: { studentId: student.id },
      order: [['date', 'DESC']],
      limit: 30
    });

    const attendanceStats = {
      present: attendance.filter(a => a.status === 'present').length,
      total: attendance.length,
      percentage: attendance.length > 0 
        ? (attendance.filter(a => a.status === 'present').length / attendance.length * 100).toFixed(2)
        : 0
    };

    res.json({
      student,
      assignments,
      grades,
      attendance: attendanceStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student profile
exports.getProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id },
      include: [
        { model: Class, as: 'currentClass' },
        { model: Section, as: 'currentSection' },
        { model: User }
      ]
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update student profile
exports.updateProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id }
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await student.update(req.body);
    res.json({ message: 'Profile updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get assignments
exports.getAssignments = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id }
    });

    const assignments = await Assignment.findAll({
      where: { classId: student.currentClassId },
      order: [['dueDate', 'ASC']]
    });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Submit assignment
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, submissionUrl, notes } = req.body;
    
    const student = await Student.findOne({
      where: { userId: req.user.id }
    });

    // Create submission record
    const submission = await AssignmentSubmission.create({
      assignmentId,
      studentId: student.id,
      submissionUrl,
      notes,
      submittedAt: new Date(),
      status: 'submitted'
    });

    res.status(201).json({ message: 'Assignment submitted successfully', submission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get grades
exports.getGrades = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id }
    });

    const grades = await Grade.findAll({
      where: { studentId: student.id },
      order: [['createdAt', 'DESC']]
    });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance
exports.getAttendance = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id }
    });

    const attendance = await Attendance.findAll({
      where: { studentId: student.id },
      order: [['date', 'DESC']]
    });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;
