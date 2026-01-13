const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Attendance = sequelize.define('Attendance', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    studentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'student_id'
    },
    classId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'class_id'
    },
    sectionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'section_id'
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('present', 'absent', 'late', 'half_day'),
      allowNull: false,
      defaultValue: 'present'
    },
    markedBy: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'marked_by'
    },
    remarks: {
      type: DataTypes.TEXT
    }
  }, {
    tableName: 'attendance',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['student_id', 'date'] },
      { fields: ['class_id', 'section_id', 'date'] }
    ]
  });

  Attendance.associate = (models) => {
    Attendance.belongsTo(models.Student, { foreignKey: 'studentId' });
    Attendance.belongsTo(models.Class, { foreignKey: 'classId' });
    Attendance.belongsTo(models.Section, { foreignKey: 'sectionId' });
    Attendance.belongsTo(models.Teacher, { foreignKey: 'markedBy' });
  };

  return Attendance;
};
