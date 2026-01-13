const { Parent, Student, User, Grade, Attendance, FeePayment, Appointment } = require('../models');

// Get parent dashboard
exports.getDashboard = async (req, res) => {
  try {
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    if (!parent) {
      return res.status(404).json({ message: 'Parent not found' });
    }

    // Get children
    const children = await Student.findAll({
      where: { schoolId: parent.schoolId },
      // Note: In production, add parent-student relationship
      limit: 5
    });

    // Get latest grades for all children
    const grades = await Grade.findAll({
      where: { studentId: children.map(c => c.id) },
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    // Get attendance summary
    const attendance = await Attendance.findAll({
      where: { studentId: children.map(c => c.id) },
      order: [['date', 'DESC']],
      limit: 30
    });

    // Get pending fees
    const pendingFees = await FeePayment.findAll({
      where: { 
        studentId: children.map(c => c.id),
        status: 'pending'
      }
    });

    const dashboardData = {
      parent,
      children,
      childrenCount: children.length,
      recentGrades: grades,
      attendanceSummary: {
        total: attendance.length,
        present: attendance.filter(a => a.status === 'present').length,
        percentage: attendance.length > 0 
          ? ((attendance.filter(a => a.status === 'present').length / attendance.length) * 100).toFixed(2)
          : 0
      },
      pendingFees: {
        count: pendingFees.length,
        total: pendingFees.reduce((sum, fee) => sum + parseFloat(fee.amount || 0), 0)
      }
    };

    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get children list
exports.getChildren = async (req, res) => {
  try {
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    const children = await Student.findAll({
      where: { schoolId: parent.schoolId },
      include: [
        { model: Class, as: 'currentClass' },
        { model: Section, as: 'currentSection' }
      ]
    });

    res.json(children);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get child's progress
exports.getChildProgress = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Verify parent has access to this student
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    const student = await Student.findByPk(studentId);
    if (!student || student.schoolId !== parent.schoolId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get grades
    const grades = await Grade.findAll({
      where: { studentId },
      order: [['createdAt', 'DESC']]
    });

    // Get assignments
    const assignments = await Assignment.findAll({
      where: { classId: student.currentClassId },
      include: [
        {
          model: AssignmentSubmission,
          where: { studentId },
          required: false
        }
      ],
      order: [['dueDate', 'DESC']],
      limit: 20
    });

    // Calculate average grade
    const averageGrade = grades.length > 0
      ? (grades.reduce((sum, g) => sum + parseFloat(g.obtainedMarks || 0), 0) / grades.length).toFixed(2)
      : 0;

    res.json({
      student,
      grades,
      assignments,
      statistics: {
        averageGrade,
        totalGrades: grades.length,
        totalAssignments: assignments.length,
        submittedAssignments: assignments.filter(a => a.AssignmentSubmissions?.length > 0).length
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get child's attendance
exports.getChildAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate } = req.query;

    // Verify access
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    const student = await Student.findByPk(studentId);
    if (!student || student.schoolId !== parent.schoolId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const where = { studentId };
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate]
      };
    }

    const attendance = await Attendance.findAll({
      where,
      order: [['date', 'DESC']]
    });

    const stats = {
      total: attendance.length,
      present: attendance.filter(a => a.status === 'present').length,
      absent: attendance.filter(a => a.status === 'absent').length,
      late: attendance.filter(a => a.status === 'late').length,
      percentage: attendance.length > 0
        ? ((attendance.filter(a => a.status === 'present').length / attendance.length) * 100).toFixed(2)
        : 0
    };

    res.json({ attendance, stats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get fee information
exports.getFees = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Verify access
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    const student = await Student.findByPk(studentId);
    if (!student || student.schoolId !== parent.schoolId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get all fees
    const fees = await StudentFee.findAll({
      where: { studentId },
      include: [
        { model: FeeStructure },
        { model: FeePayment }
      ],
      order: [['dueDate', 'DESC']]
    });

    // Calculate totals
    const totals = {
      total: fees.reduce((sum, fee) => sum + parseFloat(fee.amount || 0), 0),
      paid: fees.reduce((sum, fee) => {
        const paidAmount = fee.FeePayments
          ?.filter(p => p.status === 'completed')
          .reduce((s, p) => s + parseFloat(p.amount || 0), 0) || 0;
        return sum + paidAmount;
      }, 0),
      pending: 0
    };
    totals.pending = totals.total - totals.paid;

    res.json({ fees, totals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create appointment
exports.createAppointment = async (req, res) => {
  try {
    const { teacherId, studentId, date, time, purpose, notes } = req.body;

    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    // Verify access to student
    const student = await Student.findByPk(studentId);
    if (!student || student.schoolId !== parent.schoolId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const appointment = await Appointment.create({
      parentId: parent.id,
      teacherId,
      studentId,
      appointmentDate: date,
      appointmentTime: time,
      purpose,
      notes,
      status: 'pending'
    });

    res.status(201).json({ 
      message: 'Appointment request created successfully', 
      appointment 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get appointments
exports.getAppointments = async (req, res) => {
  try {
    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    const appointments = await Appointment.findAll({
      where: { parentId: parent.id },
      include: [
        { model: Teacher },
        { model: Student }
      ],
      order: [['appointmentDate', 'DESC']]
    });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Submit leave request
exports.submitLeaveRequest = async (req, res) => {
  try {
    const { studentId, startDate, endDate, reason } = req.body;

    const parent = await Parent.findOne({
      where: { userId: req.user.id }
    });

    // Verify access
    const student = await Student.findByPk(studentId);
    if (!student || student.schoolId !== parent.schoolId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const leaveRequest = await LeaveRequest.create({
      studentId,
      requestedBy: parent.id,
      requestedByType: 'parent',
      startDate,
      endDate,
      reason,
      status: 'pending'
    });

    res.status(201).json({ 
      message: 'Leave request submitted successfully', 
      leaveRequest 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = exports;
