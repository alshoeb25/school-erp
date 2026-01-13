const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Appointment = sequelize.define('Appointment', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    parentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'parent_id'
    },
    teacherId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'teacher_id'
    },
    studentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'student_id'
    },
    appointmentDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'appointment_date'
    },
    appointmentTime: {
      type: DataTypes.TIME,
      field: 'appointment_time'
    },
    purpose: {
      type: DataTypes.STRING(255)
    },
    notes: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'),
      defaultValue: 'pending'
    },
    responseNotes: {
      type: DataTypes.TEXT,
      field: 'response_notes'
    }
  }, {
    tableName: 'appointments',
    timestamps: true,
    underscored: true
  });

  Appointment.associate = (models) => {
    Appointment.belongsTo(models.Parent, { foreignKey: 'parentId' });
    Appointment.belongsTo(models.Teacher, { foreignKey: 'teacherId' });
    Appointment.belongsTo(models.Student, { foreignKey: 'studentId' });
  };

  return Appointment;
};
