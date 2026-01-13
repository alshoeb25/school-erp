const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ReportCard = sequelize.define('ReportCard', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    studentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'student_id'
    },
    academicYearId: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'academic_year_id'
    },
    termType: {
      type: DataTypes.ENUM('mid_term', 'final', 'annual'),
      field: 'term_type'
    },
    grades: {
      type: DataTypes.JSON,
      comment: 'Subject-wise grades'
    },
    totalMarks: {
      type: DataTypes.DECIMAL(6, 2),
      field: 'total_marks'
    },
    obtainedMarks: {
      type: DataTypes.DECIMAL(6, 2),
      field: 'obtained_marks'
    },
    percentage: {
      type: DataTypes.DECIMAL(5, 2)
    },
    grade: {
      type: DataTypes.STRING(10)
    },
    rank: {
      type: DataTypes.INTEGER
    },
    remarks: {
      type: DataTypes.TEXT
    },
    publishedAt: {
      type: DataTypes.DATE,
      field: 'published_at'
    }
  }, {
    tableName: 'report_cards',
    timestamps: true,
    underscored: true
  });

  ReportCard.associate = (models) => {
    ReportCard.belongsTo(models.Student, { foreignKey: 'studentId' });
    ReportCard.belongsTo(models.AcademicYear, { foreignKey: 'academicYearId' });
  };

  return ReportCard;
};
