const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const LeaveRequest = sequelize.define('LeaveRequest', {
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
    requestedBy: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'requested_by'
    },
    requestedByType: {
      type: DataTypes.ENUM('parent', 'student'),
      field: 'requested_by_type'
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
    reason: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'pending'
    },
    approvedBy: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'approved_by'
    },
    approvedAt: {
      type: DataTypes.DATE,
      field: 'approved_at'
    },
    rejectionReason: {
      type: DataTypes.TEXT,
      field: 'rejection_reason'
    }
  }, {
    tableName: 'leave_requests',
    timestamps: true,
    underscored: true
  });

  LeaveRequest.associate = (models) => {
    LeaveRequest.belongsTo(models.Student, { foreignKey: 'studentId' });
    LeaveRequest.belongsTo(models.User, { foreignKey: 'approvedBy', as: 'Approver' });
  };

  return LeaveRequest;
};
