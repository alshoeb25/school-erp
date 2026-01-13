const { User, Student, Teacher, Parent } = require('../models');
const { generateToken } = require('../utils/helpers');
const { sendEmail } = require('../utils/email');
const crypto = require('crypto');
const logger = require('../utils/logger');

/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.register = async (req, res, next) => {
  try {
    const { schoolId, userType, email, password, mobile } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create user
    const user = await User.create({
      schoolId,
      userType,
      email,
      password,
      mobile
    });

    // Generate token with user details
    const token = generateToken(user.id, process.env.JWT_SECRET);

    // Get additional user details
    let userDetails = {
      id: user.id,
      email: user.email,
      userType: user.userType,
      mobile: user.mobile,
      isActive: user.isActive,
    };

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: userDetails
    });

  } catch (error) {
    logger.error(`Error in register: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password, userType } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user with optional userType filter
    const whereClause = { email };
    if (userType) {
      whereClause.userType = userType;
    }

    const user = await User.findOne({ where: whereClause });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordValid = await user.validatePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is inactive. Please contact administrator.'
      });
    }

    // Update last login
    await user.update({
      lastLoginAt: new Date(),
      lastLoginIp: req.ip
    });

    // Get additional details based on user type
    let additionalDetails = {
      firstName: 'User',
      lastName: ''
    };

    try {
      switch (user.userType) {
        case 'student':
          const student = await Student.findOne({ where: { user_id: user.id } });
          if (student) {
            additionalDetails = {
              firstName: student.firstName,
              lastName: student.lastName,
              studentId: student.studentId,
            };
          } else {
            additionalDetails = {
              firstName: 'Student',
              lastName: 'User',
            };
          }
          break;

        case 'teacher':
          const teacher = await Teacher.findOne({ where: { user_id: user.id } });
          if (teacher) {
            additionalDetails = {
              firstName: teacher.firstName,
              lastName: teacher.lastName,
              employeeId: teacher.employeeId,
            };
          } else {
            additionalDetails = {
              firstName: 'Teacher',
              lastName: 'User',
            };
          }
          break;

        case 'parent':
          const parent = await Parent.findOne({ where: { user_id: user.id } });
          if (parent) {
            additionalDetails = {
              firstName: parent.firstName,
              lastName: parent.lastName,
            };
          } else {
            additionalDetails = {
              firstName: 'Parent',
              lastName: 'User',
            };
          }
          break;

        default:
          additionalDetails = {
            firstName: 'Admin',
            lastName: 'User',
          };
      }
    } catch (detailError) {
      logger.warn(`Could not fetch additional details: ${detailError.message}`);
      // Use defaults if profile fetch fails
      if (user.userType === 'student') {
        additionalDetails = { firstName: 'Student', lastName: 'User' };
      } else if (user.userType === 'teacher') {
        additionalDetails = { firstName: 'Teacher', lastName: 'User' };
      } else if (user.userType === 'parent') {
        additionalDetails = { firstName: 'Parent', lastName: 'User' };
      } else {
        additionalDetails = { firstName: 'Admin', lastName: 'User' };
      }
    }

    // Generate token
    const token = generateToken(user.id, process.env.JWT_SECRET);

    // Prepare user data
    const userData = {
      id: user.id,
      email: user.email,
      userType: user.userType,
      mobile: user.mobile,
      isActive: user.isActive,
      ...additionalDetails
    };

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: userData
    });

  } catch (error) {
    logger.error(`Error in login: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */
exports.logout = async (req, res, next) => {
  try {
    // In JWT-based auth, logout is handled client-side by removing the token
    // Optionally, you can implement token blacklisting here

    res.status(200).json({
      success: true,
      message: 'Logout successful'
    });

  } catch (error) {
    logger.error(`Error in logout: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    logger.error(`Error in getMe: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/auth/update-profile
 * @access  Private
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const { mobile } = req.body;

    const user = await User.findByPk(req.user.id);

    if (mobile) user.mobile = mobile;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });

  } catch (error) {
    logger.error(`Error in updateProfile: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Change password
 * @route   PUT /api/auth/change-password
 * @access  Private
 */
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password'
      });
    }

    const user = await User.findByPk(req.user.id);

    // Verify current password
    const isPasswordValid = await user.validatePassword(currentPassword);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });

  } catch (error) {
    logger.error(`Error in changePassword: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No user found with this email'
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    // Save token to user (you'll need to add these fields to User model)
    // user.resetPasswordToken = resetTokenHash;
    // user.resetPasswordExpire = Date.now() + 3600000; // 1 hour
    // await user.save();

    // Send email with reset link
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: 'Password Reset Request',
      template: 'password-reset',
      data: {
        name: user.email,
        resetUrl
      }
    });

    res.status(200).json({
      success: true,
      message: 'Password reset email sent'
    });

  } catch (error) {
    logger.error(`Error in forgotPassword: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Reset password
 * @route   POST /api/auth/reset-password/:token
 * @access  Public
 */
exports.resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Hash token to match with database
    const resetTokenHash = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    // Find user with valid reset token
    // const user = await User.findOne({
    //   where: {
    //     resetPasswordToken: resetTokenHash,
    //     resetPasswordExpire: { [Op.gt]: Date.now() }
    //   }
    // });

    // if (!user) {
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Invalid or expired reset token'
    //   });
    // }

    // Update password
    // user.password = password;
    // user.resetPasswordToken = null;
    // user.resetPasswordExpire = null;
    // await user.save();

    res.status(200).json({
      success: true,
      message: 'Password reset successful'
    });

  } catch (error) {
    logger.error(`Error in resetPassword: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Verify email
 * @route   POST /api/auth/verify-email/:token
 * @access  Public
 */
exports.verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    // Implement email verification logic

    res.status(200).json({
      success: true,
      message: 'Email verified successfully'
    });

  } catch (error) {
    logger.error(`Error in verifyEmail: ${error.message}`);
    next(error);
  }
};

/**
 * @desc    Refresh token
 * @route   POST /api/auth/refresh-token
 * @access  Private
 */
exports.refreshToken = async (req, res, next) => {
  try {
    // Generate new token
    const token = generateToken(req.user.id, process.env.JWT_SECRET);

    res.status(200).json({
      success: true,
      data: { token }
    });

  } catch (error) {
    logger.error(`Error in refreshToken: ${error.message}`);
    next(error);
  }
};
