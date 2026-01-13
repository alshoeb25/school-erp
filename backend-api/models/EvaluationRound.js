const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const EvaluationRound = sequelize.define('EvaluationRound', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    applicationId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'application_id'
    },
    roundNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'round_number'
    },
    roundType: {
      type: DataTypes.ENUM('entrance_test', 'interview', 'document_verification', 'other'),
      allowNull: false,
      field: 'round_type'
    },
    scheduledDate: {
      type: DataTypes.DATE,
      field: 'scheduled_date'
    },
    conductedDate: {
      type: DataTypes.DATE,
      field: 'conducted_date'
    },
    evaluatorId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'evaluator_id'
    },
    status: {
      type: DataTypes.ENUM('pending', 'scheduled', 'completed', 'cancelled'),
      defaultValue: 'pending'
    },
    score: {
      type: DataTypes.DECIMAL(5, 2)
    },
    maxScore: {
      type: DataTypes.DECIMAL(5, 2),
      field: 'max_score'
    },
    remarks: {
      type: DataTypes.TEXT
    },
    result: {
      type: DataTypes.ENUM('pass', 'fail', 'pending'),
      defaultValue: 'pending'
    }
  }, {
    tableName: 'evaluation_rounds',
    timestamps: true,
    underscored: true
  });

  EvaluationRound.associate = (models) => {
    EvaluationRound.belongsTo(models.Application, { foreignKey: 'applicationId' });
    EvaluationRound.belongsTo(models.User, { foreignKey: 'evaluatorId', as: 'Evaluator' });
  };

  return EvaluationRound;
};
