const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Section = sequelize.define('Section', {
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
    classId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'class_id'
    },
    sectionName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'section_name'
    },
    maxCapacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 40,
      field: 'max_capacity'
    },
    currentStrength: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'current_strength'
    },
    roomNumber: {
      type: DataTypes.STRING(50),
      field: 'room_number'
    },
    classTeacherId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'class_teacher_id'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'sections',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['class_id', 'section_name'] }
    ]
  });

  Section.associate = (models) => {
    Section.belongsTo(models.School, { foreignKey: 'schoolId' });
    Section.belongsTo(models.Class, { foreignKey: 'classId' });
    Section.belongsTo(models.Teacher, { foreignKey: 'classTeacherId', as: 'classTeacher' });
    Section.hasMany(models.Student, { foreignKey: 'currentSectionId' });
  };

  return Section;
};
