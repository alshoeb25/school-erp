const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Class = sequelize.define('Class', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    schoolId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'school_id'
    },
    boardId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'board_id'
    },
    classCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'class_code'
    },
    className: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'class_name'
    },
    classOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'class_order'
    },
    minAge: {
      type: DataTypes.INTEGER,
      field: 'min_age'
    },
    maxAge: {
      type: DataTypes.INTEGER,
      field: 'max_age'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'classes',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['school_id', 'board_id'] },
      { fields: ['class_code'] }
    ]
  });

  Class.associate = (models) => {
    Class.belongsTo(models.School, { foreignKey: 'schoolId' });
    Class.belongsTo(models.Board, { foreignKey: 'boardId' });
    Class.hasMany(models.Section, { foreignKey: 'classId' });
    Class.hasMany(models.Student, { foreignKey: 'currentClassId' });
  };

  return Class;
};
