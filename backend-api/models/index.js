const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const DataTypes = Sequelize.DataTypes;

// Initialize Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME || 'school_erp',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  }
);

// Import all models
const models = {
  User: require('./User')(sequelize, DataTypes),
  School: require('./School')(sequelize, DataTypes),
  Board: require('./Board')(sequelize, DataTypes),
  Class: require('./Class')(sequelize, DataTypes),
  Section: require('./Section')(sequelize, DataTypes),
  Subject: require('./Subject')(sequelize, DataTypes),
  AcademicYear: require('./AcademicYear')(sequelize, DataTypes),
  Student: require('./Student')(sequelize, DataTypes),
  Teacher: require('./Teacher')(sequelize, DataTypes),
  Parent: require('./Parent')(sequelize, DataTypes),
  Application: require('./Application')(sequelize, DataTypes),
  EvaluationRound: require('./EvaluationRound')(sequelize, DataTypes),
  AdmissionConfirmation: require('./AdmissionConfirmation')(sequelize, DataTypes),
  Attendance: require('./Attendance')(sequelize, DataTypes),
  Assignment: require('./Assignment')(sequelize, DataTypes),
  AssignmentSubmission: require('./AssignmentSubmission')(sequelize, DataTypes),
  Grade: require('./Grade')(sequelize, DataTypes),
  Test: require('./Test')(sequelize, DataTypes),
  TestQuestion: require('./TestQuestion')(sequelize, DataTypes),
  TestAttempt: require('./TestAttempt')(sequelize, DataTypes),
  ReportCard: require('./ReportCard')(sequelize, DataTypes),
  FeeStructure: require('./FeeStructure')(sequelize, DataTypes),
  StudentFee: require('./StudentFee')(sequelize, DataTypes),
  FeePayment: require('./FeePayment')(sequelize, DataTypes),
  Book: require('./Book')(sequelize, DataTypes),
  LibraryTransaction: require('./LibraryTransaction')(sequelize, DataTypes),
  Fine: require('./Fine')(sequelize, DataTypes),
  Notification: require('./Notification')(sequelize, DataTypes),
  Message: require('./Message')(sequelize, DataTypes),
  Appointment: require('./Appointment')(sequelize, DataTypes),
  LeaveRequest: require('./LeaveRequest')(sequelize, DataTypes),
  Complaint: require('./Complaint')(sequelize, DataTypes),
};

// Setup associations
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

// Export models and sequelize
module.exports = {
  sequelize,
  Sequelize,
  ...models
};
