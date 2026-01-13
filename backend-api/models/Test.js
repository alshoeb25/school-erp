const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Test = sequelize.define('Test', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    teacherId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'teacher_id'
    },
    subjectId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'subject_id'
    },
    classId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'class_id'
    },
    testType: {
      type: DataTypes.ENUM('unit_test', 'mid_term', 'final', 'quiz', 'assignment'),
      field: 'test_type'
    },
    testDate: {
      type: DataTypes.DATE,
      field: 'test_date'
    },
    duration: {
      type: DataTypes.INTEGER,
      comment: 'Duration in minutes'
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      field: 'total_marks'
    },
    passingMarks: {
      type: DataTypes.INTEGER,
      field: 'passing_marks'
    },
    status: {
      type: DataTypes.ENUM('draft', 'scheduled', 'active', 'completed'),
      defaultValue: 'draft'
    }
  }, {
    tableName: 'tests',
    timestamps: true,
    underscored: true
  });

  Test.associate = (models) => {
    Test.belongsTo(models.Teacher, { foreignKey: 'teacherId' });
    Test.belongsTo(models.Subject, { foreignKey: 'subjectId' });
    Test.belongsTo(models.Class, { foreignKey: 'classId' });
    Test.hasMany(models.TestQuestion, { foreignKey: 'testId' });
    Test.hasMany(models.TestAttempt, { foreignKey: 'testId' });
  };

  return Test;
};
