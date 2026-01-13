const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const AcademicYear = sequelize.define('AcademicYear', {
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
    yearCode: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: false,
      field: 'year_code'
    },
    yearName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'year_name'
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'start_date'
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'end_date'
    },
    isCurrent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_current'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'academic_years',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['year_code'] },
      { fields: ['is_current'] }
    ]
  });

  AcademicYear.associate = (models) => {
    AcademicYear.belongsTo(models.School, { foreignKey: 'schoolId' });
    AcademicYear.hasMany(models.Student, { foreignKey: 'academicYearId' });
  };

  return AcademicYear;
};
