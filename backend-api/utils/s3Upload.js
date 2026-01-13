const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const logger = require('./logger');

// Configure AWS
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'ap-south-1'
});

const s3 = new AWS.S3();
const bucketName = process.env.AWS_S3_BUCKET;

/**
 * Upload file to S3
 * @param {Buffer} fileBuffer - File buffer
 * @param {String} key - S3 key (path)
 * @param {String} contentType - MIME type
 * @returns {String} - S3 file URL
 */
exports.uploadToS3 = async (fileBuffer, key, contentType) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: fileBuffer,
      ContentType: contentType,
      ACL: 'private' // Change to 'public-read' if files should be publicly accessible
    };

    const result = await s3.upload(params).promise();
    logger.info(`File uploaded to S3: ${result.Location}`);
    return result.Location;

  } catch (error) {
    logger.error(`Error uploading to S3: ${error.message}`);
    throw new Error('File upload failed');
  }
};

/**
 * Delete file from S3
 * @param {String} key - S3 key (path)
 */
exports.deleteFromS3 = async (key) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key
    };

    await s3.deleteObject(params).promise();
    logger.info(`File deleted from S3: ${key}`);

  } catch (error) {
    logger.error(`Error deleting from S3: ${error.message}`);
    throw new Error('File deletion failed');
  }
};

/**
 * Generate presigned URL for private files
 * @param {String} key - S3 key (path)
 * @param {Number} expiresIn - Expiration time in seconds (default 1 hour)
 * @returns {String} - Presigned URL
 */
exports.getSignedUrl = (key, expiresIn = 3600) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key,
      Expires: expiresIn
    };

    const url = s3.getSignedUrl('getObject', params);
    return url;

  } catch (error) {
    logger.error(`Error generating signed URL: ${error.message}`);
    throw new Error('URL generation failed');
  }
};

/**
 * Generate unique file key for S3
 * @param {String} folder - Folder path
 * @param {String} filename - Original filename
 * @returns {String} - Unique S3 key
 */
exports.generateS3Key = (folder, filename) => {
  const ext = path.extname(filename);
  const uniqueName = `${uuidv4()}${ext}`;
  return `${folder}/${uniqueName}`;
};

/**
 * Upload multiple files to S3
 * @param {Array} files - Array of file objects with buffer, key, and contentType
 * @returns {Array} - Array of S3 URLs
 */
exports.uploadMultipleToS3 = async (files) => {
  try {
    const uploadPromises = files.map(file => 
      exports.uploadToS3(file.buffer, file.key, file.contentType)
    );

    const results = await Promise.all(uploadPromises);
    return results;

  } catch (error) {
    logger.error(`Error uploading multiple files: ${error.message}`);
    throw new Error('Multiple file upload failed');
  }
};
