const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Application = sequelize.define('Application', {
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
    applicationId: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'application_id'
    },
    academicYearId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'academic_year_id'
    },
    
    // Father's Details
    fatherFirstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'father_first_name'
    },
    fatherLastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'father_last_name'
    },
    fatherOccupation: {
      type: DataTypes.STRING(255),
      field: 'father_occupation'
    },
    fatherCompany: {
      type: DataTypes.STRING(255),
      field: 'father_company'
    },
    fatherMobile: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'father_mobile'
    },
    fatherEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'father_email'
    },
    fatherSalary: {
      type: DataTypes.DECIMAL(10, 2),
      field: 'father_salary'
    },
    fatherSalarySlipUrl: {
      type: DataTypes.TEXT,
      field: 'father_salary_slip_url'
    },
    
    // Mother's Details
    motherFirstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'mother_first_name'
    },
    motherLastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'mother_last_name'
    },
    motherOccupation: {
      type: DataTypes.STRING(255),
      field: 'mother_occupation'
    },
    motherCompany: {
      type: DataTypes.STRING(255),
      field: 'mother_company'
    },
    motherMobile: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'mother_mobile'
    },
    motherEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'mother_email'
    },
    motherSalary: {
      type: DataTypes.DECIMAL(10, 2),
      field: 'mother_salary'
    },
    motherSalarySlipUrl: {
      type: DataTypes.TEXT,
      field: 'mother_salary_slip_url'
    },
    
    // Address
    addressLine1: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'address_line1'
    },
    addressLine2: {
      type: DataTypes.TEXT,
      field: 'address_line2'
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    pincode: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'India'
    },
    
    // Child's Details
    childFirstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'child_first_name'
    },
    childSurname: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'child_surname'
    },
    childDob: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'child_dob'
    },
    childGender: {
      type: DataTypes.ENUM('Male', 'Female', 'Other'),
      allowNull: false,
      field: 'child_gender'
    },
    childPhotoUrl: {
      type: DataTypes.TEXT,
      field: 'child_photo_url'
    },
    childIdProofUrl: {
      type: DataTypes.TEXT,
      field: 'child_id_proof_url'
    },
    
    // Academic Details
    category: {
      type: DataTypes.ENUM('General', 'Reserved', 'Teachers Ward', 'Scholarship', 'Sponsored', 'Sports Quota', 'Military Service'),
      allowNull: false
    },
    preferredBoardId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'preferred_board_id'
    },
    preferredBranch: {
      type: DataTypes.STRING(255),
      field: 'preferred_branch'
    },
    classId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'class_id'
    },
    previousSchoolName: {
      type: DataTypes.STRING(255),
      field: 'previous_school_name'
    },
    reportCardUrl: {
      type: DataTypes.TEXT,
      field: 'report_card_url'
    },
    
    // Hostel
    hostelRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'hostel_required'
    },
    hostelSharingType: {
      type: DataTypes.ENUM('single', 'twin', 'multi'),
      field: 'hostel_sharing_type'
    },
    
    // Evaluation
    evaluationMode: {
      type: DataTypes.ENUM('online', 'offline'),
      allowNull: false,
      field: 'evaluation_mode'
    },
    preferredTimeSlot: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'preferred_time_slot'
    },
    evaluationDate: {
      type: DataTypes.DATEONLY,
      field: 'evaluation_date'
    },
    
    // Application Status
    status: {
      type: DataTypes.ENUM('pending_payment', 'payment_completed', 'under_evaluation', 'selected', 'rejected', 'waitlist', 'admitted'),
      defaultValue: 'pending_payment'
    },
    applicationFee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 500.00,
      field: 'application_fee'
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
      defaultValue: 'pending',
      field: 'payment_status'
    },
    paymentId: {
      type: DataTypes.STRING(255),
      field: 'payment_id'
    },
    paymentDate: {
      type: DataTypes.DATE,
      field: 'payment_date'
    },
    appliedDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'applied_date'
    }
  }, {
    tableName: 'applications',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['application_id'] },
      { fields: ['status'] },
      { fields: ['class_id', 'applied_date'] },
      { fields: ['payment_status'] }
    ]
  });

  return Application;
};
