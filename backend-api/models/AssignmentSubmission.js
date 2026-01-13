const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const AssignmentSubmission = sequelize.define('AssignmentSubmission', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    assignmentId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'assignment_id' },
    studentId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'student_id' },
    submissionUrl: { type: DataTypes.TEXT, field: 'submission_url' },
    submittedAt: { type: DataTypes.DATE, field: 'submitted_at' },
    grade: { type: DataTypes.DECIMAL(5, 2) },
    feedback: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('submitted', 'graded', 'late'), defaultValue: 'submitted' }
  }, { tableName: 'assignment_submissions', timestamps: true, underscored: true });

  AssignmentSubmission.associate = (models) => {
    AssignmentSubmission.belongsTo(models.Assignment, { foreignKey: 'assignmentId' });
    AssignmentSubmission.belongsTo(models.Student, { foreignKey: 'studentId' });
  };

  return AssignmentSubmission;
};
