const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Parent = sequelize.define('Parent', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'user_id'
    },
    schoolId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'school_id'
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'first_name'
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'last_name'
    },
    relation: {
      type: DataTypes.ENUM('father', 'mother', 'guardian', 'other'),
      allowNull: false
    },
    occupation: {
      type: DataTypes.STRING(255)
    },
    companyName: {
      type: DataTypes.STRING(255),
      field: 'company_name'
    },
    annualIncome: {
      type: DataTypes.DECIMAL(12, 2),
      field: 'annual_income'
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    alternateMobile: {
      type: DataTypes.STRING(20),
      field: 'alternate_mobile'
    },
    address: {
      type: DataTypes.TEXT
    },
    isPrimaryContact: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_primary_contact'
    }
  }, {
    tableName: 'parents',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['mobile'] }
    ]
  });

  Parent.associate = (models) => {
    Parent.belongsTo(models.User, { foreignKey: 'userId' });
    Parent.belongsTo(models.School, { foreignKey: 'schoolId' });
  };

  return Parent;
};
