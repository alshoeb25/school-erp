const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Board = sequelize.define('Board', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    boardCode: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'board_code'
    },
    boardName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'board_name'
    },
    description: {
      type: DataTypes.TEXT
    },
    gradingSystem: {
      type: DataTypes.ENUM('percentage', 'grade', 'both'),
      defaultValue: 'both',
      field: 'grading_system'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'boards',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['board_code'] }
    ]
  });

  Board.associate = (models) => {
    Board.hasMany(models.Class, { foreignKey: 'boardId' });
  };

  return Board;
};
