const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Student = sequelize.define('Student', {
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
    admissionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'admission_id'
    },
    studentId: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'student_id'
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
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'date_of_birth'
    },
    gender: {
      type: DataTypes.ENUM('Male', 'Female', 'Other'),
      allowNull: false
    },
    bloodGroup: {
      type: DataTypes.STRING(10),
      field: 'blood_group'
    },
    photoUrl: {
      type: DataTypes.TEXT,
      field: 'photo_url'
    },
    currentClassId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'current_class_id'
    },
    currentSectionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'current_section_id'
    },
    academicYearId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'academic_year_id'
    },
    rollNumber: {
      type: DataTypes.STRING(50),
      field: 'roll_number'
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
    category: {
      type: DataTypes.STRING(50)
    },
    religion: {
      type: DataTypes.STRING(50)
    },
    caste: {
      type: DataTypes.STRING(50)
    },
    nationality: {
      type: DataTypes.STRING(100),
      defaultValue: 'Indian'
    },
    motherTongue: {
      type: DataTypes.STRING(50),
      field: 'mother_tongue'
    },
    medicalConditions: {
      type: DataTypes.TEXT,
      field: 'medical_conditions'
    },
    allergies: {
      type: DataTypes.TEXT
    },
    hostelRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'hostel_required'
    },
    hostelRoomId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'hostel_room_id'
    },
    transportRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'transport_required'
    },
    routeId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'route_id'
    },
    admissionDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'admission_date'
    },
    leavingDate: {
      type: DataTypes.DATEONLY,
      field: 'leaving_date'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'students',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['student_id'] },
      { fields: ['current_class_id', 'current_section_id'] },
      { fields: ['is_active'] }
    ]
  });

  Student.associate = (models) => {
    Student.belongsTo(models.User, { foreignKey: 'userId' });
    Student.belongsTo(models.School, { foreignKey: 'schoolId' });
    Student.belongsTo(models.Class, { foreignKey: 'currentClassId', as: 'currentClass' });
    Student.belongsTo(models.Section, { foreignKey: 'currentSectionId', as: 'currentSection' });
    Student.belongsTo(models.AcademicYear, { foreignKey: 'academicYearId' });
    Student.hasMany(models.Attendance, { foreignKey: 'studentId' });
    Student.hasMany(models.Grade, { foreignKey: 'studentId' });
    Student.hasMany(models.AssignmentSubmission, { foreignKey: 'studentId' });
  };

  return Student;
};
