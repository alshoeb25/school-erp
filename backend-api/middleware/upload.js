const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Configure multer for memory storage (will upload to S3)
const storage = multer.memoryStorage();

// File filter function
const fileFilter = (req, file, cb) => {
  // Allowed file extensions
  const allowedTypes = {
    image: /jpeg|jpg|png|gif|webp/,
    document: /pdf|doc|docx|xls|xlsx/,
    all: /jpeg|jpg|png|gif|webp|pdf|doc|docx|xls|xlsx/
  };

  // Get file extension
  const extname = path.extname(file.originalname).toLowerCase().substring(1);

  // Determine allowed types based on field name
  let allowed = allowedTypes.all;
  if (file.fieldname.includes('photo') || file.fieldname.includes('image')) {
    allowed = allowedTypes.image;
  } else if (file.fieldname.includes('salary') || file.fieldname.includes('proof') || file.fieldname.includes('card')) {
    allowed = allowedTypes.document;
  }

  if (allowed.test(extname)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type. Only ${allowed.source} files are allowed.`), false);
  }
};

// Multer upload configuration
const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_UPLOAD) || 10 * 1024 * 1024, // 10MB default
  },
  fileFilter: fileFilter
});

module.exports = upload;
