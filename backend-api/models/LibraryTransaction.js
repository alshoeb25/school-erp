const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const LibraryTransaction = sequelize.define('LibraryTransaction', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    bookId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'book_id' },
    borrowerId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: 'borrower_id' },
    borrowerType: { type: DataTypes.ENUM('student', 'teacher'), allowNull: false, field: 'borrower_type' },
    issuedDate: { type: DataTypes.DATEONLY, allowNull: false, field: 'issued_date' },
    dueDate: { type: DataTypes.DATEONLY, field: 'due_date' },
    returnedDate: { type: DataTypes.DATEONLY, field: 'returned_date' },
    status: { type: DataTypes.ENUM('issued', 'returned'), defaultValue: 'issued' }
  }, { tableName: 'library_transactions', timestamps: true, underscored: true });

  LibraryTransaction.associate = (models) => {
    LibraryTransaction.belongsTo(models.Book, { foreignKey: 'bookId' });
  };

  return LibraryTransaction;
};
