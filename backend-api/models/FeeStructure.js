const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const FeeStructure = sequelize.define('FeeStructure', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    schoolId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'school_id' },
    classId: { type: DataTypes.BIGINT.UNSIGNED, field: 'class_id' },
    feeType: { type: DataTypes.STRING(100), allowNull: false, field: 'fee_type' },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    frequency: { type: DataTypes.ENUM('monthly', 'quarterly', 'annually', 'one_time'), defaultValue: 'monthly' },
    description: { type: DataTypes.TEXT }
  }, { tableName: 'fee_structures', timestamps: true, underscored: true });

  FeeStructure.associate = (models) => {
    FeeStructure.belongsTo(models.School, { foreignKey: 'schoolId' });
    FeeStructure.belongsTo(models.Class, { foreignKey: 'classId' });
    FeeStructure.hasMany(models.StudentFee, { foreignKey: 'feeStructureId' });
  };

  return FeeStructure;
};
