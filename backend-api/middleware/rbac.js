const jwt = require('jsonwebtoken');
const { User } = require('../models');

// RBAC Middleware - Role-Based Access Control
const authorize = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      // Get token from header
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');

      // Get user from database
      const user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] },
      });

      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }

      if (!user.isActive) {
        return res.status(403).json({ message: 'User account is deactivated' });
      }

      // Check if user's role is allowed
      if (allowedRoles.length > 0 && !allowedRoles.includes(user.userType)) {
        return res.status(403).json({
          message: 'Access denied. Insufficient permissions.',
          requiredRoles: allowedRoles,
          userRole: user.userType,
        });
      }

      // Add user to request
      req.user = user;
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token expired' });
      }
      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({ message: 'Invalid token' });
      }
      return res.status(500).json({ message: 'Server error', error: error.message });
    }
  };
};

// Role definitions with permissions
const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  HEAD_OF_SCHOOL: 'head_of_school',
  DEPARTMENT_HEAD: 'department_head',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent',
};

// Permission hierarchy
const ROLE_HIERARCHY = {
  super_admin: 7,
  admin: 6,
  head_of_school: 5,
  department_head: 4,
  teacher: 3,
  parent: 2,
  student: 1,
};

// Check if user has required permission level
const hasPermission = (userRole, requiredRole) => {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
};

// Middleware to check specific permissions
const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    const userRole = req.user?.userType;

    if (!userRole) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    if (hasPermission(userRole, requiredPermission)) {
      next();
    } else {
      return res.status(403).json({
        message: 'Insufficient permissions',
        required: requiredPermission,
        current: userRole,
      });
    }
  };
};

// Check if user owns the resource or is admin
const checkOwnershipOrAdmin = (req, res, next) => {
  const userId = req.user.id;
  const resourceUserId = req.params.userId || req.body.userId;
  const userRole = req.user.userType;

  const isOwner = userId === parseInt(resourceUserId);
  const isAdmin = ['admin', 'super_admin'].includes(userRole);

  if (isOwner || isAdmin) {
    next();
  } else {
    return res.status(403).json({
      message: 'You can only access your own resources',
    });
  }
};

module.exports = {
  authorize,
  ROLES,
  hasPermission,
  checkPermission,
  checkOwnershipOrAdmin,
};
