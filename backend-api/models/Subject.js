const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Subject = sequelize.define('Subject', {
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
    subjectCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'subject_code'
    },
    subjectName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'subject_name'
    },
    subjectType: {
      type: DataTypes.ENUM('core', 'elective', 'co-curricular'),
      defaultValue: 'core',
      field: 'subject_type'
    },
    hasPractical: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'has_practical'
    },
    creditHours: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'credit_hours'
    },
    description: {
      type: DataTypes.TEXT
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'subjects',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['subject_code'] }
    ]
  });

  Subject.associate = (models) => {
    Subject.belongsTo(models.School, { foreignKey: 'schoolId' });
    Subject.hasMany(models.Assignment, { foreignKey: 'subjectId' });
    Subject.hasMany(models.Test, { foreignKey: 'subjectId' });
  };

  return Subject;
};
