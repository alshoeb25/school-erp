const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Complaint = sequelize.define('Complaint', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    complainantId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'complainant_id'
    },
    complainantType: {
      type: DataTypes.ENUM('student', 'parent', 'teacher'),
      field: 'complainant_type'
    },
    category: {
      type: DataTypes.STRING(100)
    },
    subject: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium'
    },
    status: {
      type: DataTypes.ENUM('open', 'in_progress', 'resolved', 'closed'),
      defaultValue: 'open'
    },
    assignedTo: {
      type: DataTypes.BIGINT.UNSIGNED,
      field: 'assigned_to'
    },
    resolution: {
      type: DataTypes.TEXT
    },
    resolvedAt: {
      type: DataTypes.DATE,
      field: 'resolved_at'
    }
  }, {
    tableName: 'complaints',
    timestamps: true,
    underscored: true
  });

  Complaint.associate = (models) => {
    Complaint.belongsTo(models.User, { foreignKey: 'assignedTo', as: 'AssignedUser' });
  };

  return Complaint;
};
