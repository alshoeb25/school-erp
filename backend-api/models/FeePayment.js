const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const FeePayment = sequelize.define('FeePayment', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    studentFeeId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'student_fee_id' },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    paymentMethod: { type: DataTypes.STRING(50), field: 'payment_method' },
    razorpayOrderId: { type: DataTypes.STRING(255), field: 'razorpay_order_id' },
    razorpayPaymentId: { type: DataTypes.STRING(255), field: 'razorpay_payment_id' },
    paidAt: { type: DataTypes.DATE, field: 'paid_at' },
    status: { type: DataTypes.ENUM('initiated', 'completed', 'failed'), defaultValue: 'initiated' }
  }, { tableName: 'fee_payments', timestamps: true, underscored: true });

  FeePayment.associate = (models) => {
    FeePayment.belongsTo(models.StudentFee, { foreignKey: 'studentFeeId' });
  };

  return FeePayment;
};
