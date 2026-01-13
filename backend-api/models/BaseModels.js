// School Model
const School = (sequelize, DataTypes) => {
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
    address: DataTypes.TEXT,
    city: DataTypes.STRING(100),
    state: DataTypes.STRING(100),
    pincode: DataTypes.STRING(10),
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'India'
    },
    phone: DataTypes.STRING(20),
    email: DataTypes.STRING(255),
    website: DataTypes.STRING(255),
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
    underscored: true
  });

  return School;
};

// Board Model
const Board = (sequelize, DataTypes) => {
  const Board = sequelize.define('Board', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    boardCode: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      field: 'board_code'
    },
    boardName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'board_name'
    },
    description: DataTypes.TEXT,
    gradingSystem: {
      type: DataTypes.ENUM('percentage', 'grade', 'both'),
      defaultValue: 'both',
      field: 'grading_system'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'boards',
    timestamps: true,
    underscored: true
  });

  return Board;
};

// Class Model
const Class = (sequelize, DataTypes) => {
  const Class = sequelize.define('Class', {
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
    boardId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'board_id'
    },
    classCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'class_code'
    },
    className: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'class_name'
    },
    classOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'class_order'
    },
    minAge: {
      type: DataTypes.INTEGER,
      field: 'min_age'
    },
    maxAge: {
      type: DataTypes.INTEGER,
      field: 'max_age'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'classes',
    timestamps: true,
    underscored: true
  });

  Class.associate = (models) => {
    Class.belongsTo(models.School, { foreignKey: 'schoolId' });
    Class.belongsTo(models.Board, { foreignKey: 'boardId' });
  };

  return Class;
};

// Section Model
const Section = (sequelize, DataTypes) => {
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
    underscored: true
  });

  Section.associate = (models) => {
    Section.belongsTo(models.School, { foreignKey: 'schoolId' });
    Section.belongsTo(models.Class, { foreignKey: 'classId' });
  };

  return Section;
};

// Subject Model
const Subject = (sequelize, DataTypes) => {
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
    description: DataTypes.TEXT,
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'subjects',
    timestamps: true,
    underscored: true
  });

  Subject.associate = (models) => {
    Subject.belongsTo(models.School, { foreignKey: 'schoolId' });
  };

  return Subject;
};

// Academic Year Model
const AcademicYear = (sequelize, DataTypes) => {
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
    underscored: true
  });

  AcademicYear.associate = (models) => {
    AcademicYear.belongsTo(models.School, { foreignKey: 'schoolId' });
  };

  return AcademicYear;
};

module.exports = { School, Board, Class, Section, Subject, AcademicYear };
