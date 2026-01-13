const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const AdmissionConfirmation = sequelize.define('AdmissionConfirmation', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    applicationId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'application_id'
    },
    studentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'student_id'
    },
    admissionNumber: {
      type: DataTypes.STRING(50),
      unique: true,
      field: 'admission_number'
    },
    confirmationDate: {
      type: DataTypes.DATE,
      field: 'confirmation_date'
    },
    classId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'class_id'
    },
    sectionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'section_id'
    },
    academicYearId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'academic_year_id'
    },
    rollNumber: {
      type: DataTypes.STRING(20),
      field: 'roll_number'
    },
    status: {
      type: DataTypes.ENUM('confirmed', 'cancelled', 'transferred'),
      defaultValue: 'confirmed'
    }
  }, {
    tableName: 'admission_confirmations',
    timestamps: true,
    underscored: true
  });

  AdmissionConfirmation.associate = (models) => {
    AdmissionConfirmation.belongsTo(models.Application, { foreignKey: 'applicationId' });
    AdmissionConfirmation.belongsTo(models.Student, { foreignKey: 'studentId' });
    AdmissionConfirmation.belongsTo(models.Class, { foreignKey: 'classId' });
    AdmissionConfirmation.belongsTo(models.Section, { foreignKey: 'sectionId' });
    AdmissionConfirmation.belongsTo(models.AcademicYear, { foreignKey: 'academicYearId' });
  };

  return AdmissionConfirmation;
};
