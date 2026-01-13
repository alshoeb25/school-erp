const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Teacher = sequelize.define('Teacher', {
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
    employeeId: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'employee_id'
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
      field: 'date_of_birth'
    },
    gender: {
      type: DataTypes.ENUM('Male', 'Female', 'Other')
    },
    bloodGroup: {
      type: DataTypes.STRING(10),
      field: 'blood_group'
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
    emergencyContact: {
      type: DataTypes.STRING(20),
      field: 'emergency_contact'
    },
    qualification: {
      type: DataTypes.STRING(255)
    },
    specialization: {
      type: DataTypes.STRING(255)
    },
    experienceYears: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'experience_years'
    },
    dateOfJoining: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'date_of_joining'
    },
    employmentType: {
      type: DataTypes.ENUM('permanent', 'contract', 'part_time'),
      defaultValue: 'permanent',
      field: 'employment_type'
    },
    designation: {
      type: DataTypes.STRING(100)
    },
    department: {
      type: DataTypes.STRING(100)
    },
    biometricId: {
      type: DataTypes.STRING(50),
      field: 'biometric_id'
    },
    rfidId: {
      type: DataTypes.STRING(50),
      field: 'rfid_id'
    },
    photoUrl: {
      type: DataTypes.TEXT,
      field: 'photo_url'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'teachers',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['employee_id'] },
      { fields: ['biometric_id'] },
      { fields: ['rfid_id'] }
    ]
  });

  Teacher.associate = (models) => {
    Teacher.belongsTo(models.User, { foreignKey: 'userId' });
    Teacher.belongsTo(models.School, { foreignKey: 'schoolId' });
    Teacher.hasMany(models.Assignment, { foreignKey: 'teacherId' });
    Teacher.hasMany(models.Test, { foreignKey: 'teacherId' });
    Teacher.hasMany(models.Attendance, { foreignKey: 'markedBy' });
  };

  return Teacher;
};
