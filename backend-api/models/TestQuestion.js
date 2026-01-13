const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TestQuestion = sequelize.define('TestQuestion', {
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
    questionNumber: {
      type: DataTypes.INTEGER,
      field: 'question_number'
    },
    questionText: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'question_text'
    },
    questionType: {
      type: DataTypes.ENUM('mcq', 'true_false', 'short_answer', 'long_answer'),
      field: 'question_type'
    },
    options: {
      type: DataTypes.JSON,
      comment: 'For MCQ questions'
    },
    correctAnswer: {
      type: DataTypes.TEXT,
      field: 'correct_answer'
    },
    marks: {
      type: DataTypes.DECIMAL(5, 2)
    }
  }, {
    tableName: 'test_questions',
    timestamps: true,
    underscored: true
  });

  TestQuestion.associate = (models) => {
    TestQuestion.belongsTo(models.Test, { foreignKey: 'testId' });
  };

  return TestQuestion;
};
