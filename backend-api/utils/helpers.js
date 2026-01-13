const crypto = require('crypto');

/**
 * Generate unique application ID
 * @param {String} classGrade - Class/Grade name
 * @param {String} academicYear - Academic year
 * @returns {String} - Unique application ID
 */
exports.generateApplicationId = async (classGrade, academicYear) => {
  const year = academicYear.split('-')[0];
  const classCode = classGrade.replace(/\s+/g, '').toUpperCase().substring(0, 5);
  const random = Math.floor(1000 + Math.random() * 9000);
  const timestamp = Date.now().toString().slice(-4);
  
  return `EA-${year}-${classCode}-${random}${timestamp}`;
};

/**
 * Generate unique student ID
 * @param {String} classGrade - Class/Grade name
 * @param {String} academicYear - Academic year
 * @param {Number} sequence - Sequential number
 * @returns {String} - Unique student ID
 */
exports.generateStudentId = (classGrade, academicYear, sequence) => {
  const year = academicYear.split('-')[0];
  const classCode = classGrade.replace(/\s+/g, '').toUpperCase().substring(0, 3);
  const seq = sequence.toString().padStart(4, '0');
  
  return `EA-${year}-${classCode}-${seq}`;
};

/**
 * Generate unique employee ID
 * @param {String} department - Department name
 * @param {Number} sequence - Sequential number
 * @returns {String} - Unique employee ID
 */
exports.generateEmployeeId = (department, sequence) => {
  const year = new Date().getFullYear();
  const deptCode = department.substring(0, 3).toUpperCase();
  const seq = sequence.toString().padStart(4, '0');
  
  return `EA-${year}-${deptCode}-${seq}`;
};

/**
 * Generate random OTP
 * @param {Number} length - OTP length (default 6)
 * @returns {String} - Random OTP
 */
exports.generateOTP = (length = 6) => {
  const digits = '0123456789';
  let otp = '';
  
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  
  return otp;
};

/**
 * Generate random password
 * @param {Number} length - Password length (default 10)
 * @returns {String} - Random password
 */
exports.generatePassword = (length = 10) => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
  let password = '';
  
  for (let i = 0; i < length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)];
  }
  
  return password;
};

/**
 * Generate JWT token
 * @param {Number} userId - User ID
 * @param {String} secret - JWT secret
 * @param {String} expiresIn - Token expiration
 * @returns {String} - JWT token
 */
exports.generateToken = (userId, secret, expiresIn = '7d') => {
  const jwt = require('jsonwebtoken');
  return jwt.sign({ id: userId }, secret, { expiresIn });
};

/**
 * Calculate age from date of birth
 * @param {Date} dateOfBirth - Date of birth
 * @returns {Number} - Age in years
 */
exports.calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

/**
 * Calculate date difference in days
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {Number} - Difference in days
 */
exports.dateDiffInDays = (date1, date2) => {
  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @param {String} format - Format string (default 'DD-MM-YYYY')
 * @returns {String} - Formatted date
 */
exports.formatDate = (date, format = 'DD-MM-YYYY') => {
  const d = new Date(date);
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  
  if (format === 'DD-MM-YYYY') {
    return `${day}-${month}-${year}`;
  } else if (format === 'MM-DD-YYYY') {
    return `${month}-${day}-${year}`;
  } else if (format === 'YYYY-MM-DD') {
    return `${year}-${month}-${day}`;
  }
  
  return `${day}-${month}-${year}`;
};

/**
 * Sanitize filename
 * @param {String} filename - Original filename
 * @returns {String} - Sanitized filename
 */
exports.sanitizeFilename = (filename) => {
  return filename.replace(/[^a-z0-9._-]/gi, '_').toLowerCase();
};

/**
 * Generate receipt number
 * @param {String} type - Receipt type (FEE, ADMISSION, etc.)
 * @returns {String} - Receipt number
 */
exports.generateReceiptNumber = (type = 'FEE') => {
  const year = new Date().getFullYear();
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(10000 + Math.random() * 90000);
  
  return `${type}-${year}${month}-${random}`;
};

/**
 * Calculate percentage
 * @param {Number} obtained - Obtained marks
 * @param {Number} total - Total marks
 * @param {Number} decimals - Decimal places (default 2)
 * @returns {Number} - Percentage
 */
exports.calculatePercentage = (obtained, total, decimals = 2) => {
  if (total === 0) return 0;
  return parseFloat(((obtained / total) * 100).toFixed(decimals));
};

/**
 * Calculate grade from percentage
 * @param {Number} percentage - Percentage
 * @returns {String} - Grade
 */
exports.calculateGrade = (percentage) => {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C+';
  if (percentage >= 40) return 'C';
  if (percentage >= 33) return 'D';
  return 'F';
};

/**
 * Paginate results
 * @param {Number} page - Current page
 * @param {Number} limit - Results per page
 * @returns {Object} - Offset and limit
 */
exports.getPagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit: parseInt(limit) };
};

/**
 * Generate pagination metadata
 * @param {Number} total - Total records
 * @param {Number} page - Current page
 * @param {Number} limit - Records per page
 * @returns {Object} - Pagination metadata
 */
exports.getPaginationMeta = (total, page, limit) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    currentPage: parseInt(page),
    totalPages,
    totalRecords: total,
    recordsPerPage: parseInt(limit),
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1
  };
};

/**
 * Encrypt sensitive data
 * @param {String} text - Text to encrypt
 * @returns {String} - Encrypted text
 */
exports.encrypt = (text) => {
  const algorithm = 'aes-256-cbc';
  const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
  const iv = crypto.randomBytes(16);
  
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return iv.toString('hex') + ':' + encrypted;
};

/**
 * Decrypt sensitive data
 * @param {String} encryptedText - Encrypted text
 * @returns {String} - Decrypted text
 */
exports.decrypt = (encryptedText) => {
  const algorithm = 'aes-256-cbc';
  const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
  
  const parts = encryptedText.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const encrypted = parts[1];
  
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};
