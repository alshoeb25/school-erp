const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Assignment = sequelize.define('Assignment', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    teacherId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'teacher_id' },
    classId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'class_id' },
    subjectId: { type: DataTypes.BIGINT.UNSIGNED, field: 'subject_id' },
    title: { type: DataTypes.STRING(255), allowNull: false },
    description: { type: DataTypes.TEXT },
    dueDate: { type: DataTypes.DATEONLY, field: 'due_date' },
    maxMarks: { type: DataTypes.INTEGER, field: 'max_marks' },
    attachmentUrl: { type: DataTypes.TEXT, field: 'attachment_url' },
    status: { type: DataTypes.ENUM('active', 'closed'), defaultValue: 'active' }
  }, { tableName: 'assignments', timestamps: true, underscored: true });

  Assignment.associate = (models) => {
    Assignment.belongsTo(models.Teacher, { foreignKey: 'teacherId' });
    Assignment.belongsTo(models.Class, { foreignKey: 'classId' });
    Assignment.belongsTo(models.Subject, { foreignKey: 'subjectId' });
    Assignment.hasMany(models.AssignmentSubmission, { foreignKey: 'assignmentId' });
  };

  return Assignment;
};
