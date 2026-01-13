const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const School = sequelize.define('School', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    schoolCode: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'school_code'
    },
    schoolName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'school_name'
    },
    address: {
      type: DataTypes.TEXT
    },
    city: {
      type: DataTypes.STRING(100)
    },
    state: {
      type: DataTypes.STRING(100)
    },
    pincode: {
      type: DataTypes.STRING(10)
    },
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'India'
    },
    phone: {
      type: DataTypes.STRING(20)
    },
    email: {
      type: DataTypes.STRING(255)
    },
    website: {
      type: DataTypes.STRING(255)
    },
    logoUrl: {
      type: DataTypes.TEXT,
      field: 'logo_url'
    },
    establishedYear: {
      type: DataTypes.INTEGER,
      field: 'established_year'
    },
    affiliationNumber: {
      type: DataTypes.STRING(100),
      field: 'affiliation_number'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'schools',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['school_code'] },
      { fields: ['is_active'] }
    ]
  });

  School.associate = (models) => {
    School.hasMany(models.User, { foreignKey: 'schoolId' });
    School.hasMany(models.Student, { foreignKey: 'schoolId' });
    School.hasMany(models.Teacher, { foreignKey: 'schoolId' });
    School.hasMany(models.Class, { foreignKey: 'schoolId' });
  };

  return School;
};
