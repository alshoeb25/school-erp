const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StudentFee = sequelize.define('StudentFee', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'student_id' },
    feeStructureId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'fee_structure_id' },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    dueDate: { type: DataTypes.DATEONLY, field: 'due_date' },
    status: { type: DataTypes.ENUM('pending', 'partial', 'paid'), defaultValue: 'pending' }
  }, { tableName: 'student_fees', timestamps: true, underscored: true });

  StudentFee.associate = (models) => {
    StudentFee.belongsTo(models.Student, { foreignKey: 'studentId' });
    StudentFee.belongsTo(models.FeeStructure, { foreignKey: 'feeStructureId' });
    StudentFee.hasMany(models.FeePayment, { foreignKey: 'studentFeeId' });
  };

  return StudentFee;
};
