const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TestAttempt = sequelize.define('TestAttempt', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    testId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'test_id'
    },
    studentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'student_id'
    },
    startedAt: {
      type: DataTypes.DATE,
      field: 'started_at'
    },
    submittedAt: {
      type: DataTypes.DATE,
      field: 'submitted_at'
    },
    answers: {
      type: DataTypes.JSON
    },
    marksObtained: {
      type: DataTypes.DECIMAL(5, 2),
      field: 'marks_obtained'
    },
    status: {
      type: DataTypes.ENUM('in_progress', 'submitted', 'graded'),
      defaultValue: 'in_progress'
    }
  }, {
    tableName: 'test_attempts',
    timestamps: true,
    underscored: true
  });

  TestAttempt.associate = (models) => {
    TestAttempt.belongsTo(models.Test, { foreignKey: 'testId' });
    TestAttempt.belongsTo(models.Student, { foreignKey: 'studentId' });
  };

  return TestAttempt;
};
