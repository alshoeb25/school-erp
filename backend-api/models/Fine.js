const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Fine = sequelize.define('Fine', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    transactionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'transaction_id'
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    reason: {
      type: DataTypes.STRING(255)
    },
    status: {
      type: DataTypes.ENUM('pending', 'paid', 'waived'),
      defaultValue: 'pending'
    },
    paidAt: {
      type: DataTypes.DATE,
      field: 'paid_at'
    },
    paymentMethod: {
      type: DataTypes.STRING(50),
      field: 'payment_method'
    }
  }, {
    tableName: 'fines',
    timestamps: true,
    underscored: true
  });

  Fine.associate = (models) => {
    Fine.belongsTo(models.LibraryTransaction, { foreignKey: 'transactionId' });
  };

  return Fine;
};
