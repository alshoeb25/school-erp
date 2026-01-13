const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Grade = sequelize.define('Grade', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'student_id' },
    subjectId: { type: DataTypes.BIGINT.UNSIGNED, field: 'subject_id' },
    examType: { type: DataTypes.STRING(100), field: 'exam_type' },
    maxMarks: { type: DataTypes.INTEGER, field: 'max_marks' },
    obtainedMarks: { type: DataTypes.DECIMAL(5, 2), field: 'obtained_marks' },
    grade: { type: DataTypes.STRING(10) },
    remarks: { type: DataTypes.TEXT }
  }, { tableName: 'grades', timestamps: true, underscored: true });

  Grade.associate = (models) => {
    Grade.belongsTo(models.Student, { foreignKey: 'studentId' });
    Grade.belongsTo(models.Subject, { foreignKey: 'subjectId' });
  };

  return Grade;
};
