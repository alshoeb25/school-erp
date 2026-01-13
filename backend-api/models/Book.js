const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Book = sequelize.define('Book', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    isbn: { type: DataTypes.STRING(20), unique: true },
    title: { type: DataTypes.STRING(255), allowNull: false },
    author: { type: DataTypes.STRING(255) },
    publisher: { type: DataTypes.STRING(255) },
    category: { type: DataTypes.STRING(100) },
    totalCopies: { type: DataTypes.INTEGER, defaultValue: 1, field: 'total_copies' },
    availableCopies: { type: DataTypes.INTEGER, defaultValue: 1, field: 'available_copies' },
    status: { type: DataTypes.ENUM('available', 'unavailable'), defaultValue: 'available' }
  }, { tableName: 'books', timestamps: true, underscored: true });

  Book.associate = (models) => {
    Book.hasMany(models.LibraryTransaction, { foreignKey: 'bookId' });
  };

  return Book;
};
