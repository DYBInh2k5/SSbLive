const { validationResult } = require('express-validator');

/**
 * Response helper utilities for consistent API responses
 */

/**
 * Handle validation errors from express-validator
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {string} message - Custom error message
 * @returns {Object|null} Response object or null if no errors
 */
const handleValidationErrors = (req, res, message = 'Dữ liệu không hợp lệ') => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message,
      errors: errors.array()
    });
  }
  return null;
};

/**
 * Handle server errors consistently
 * @param {Object} res - Express response object
 * @param {Error} error - Error object
 * @param {string} context - Context where error occurred
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Response object
 */
const handleServerError = (res, error, context = '', statusCode = 500) => {
  console.error(`${context} error:`, error);
  return res.status(statusCode).json({
    success: false,
    message: 'Lỗi server',
    ...(process.env.NODE_ENV === 'development' && { error: error.message })
  });
};

/**
 * Send success response
 * @param {Object} res - Express response object
 * @param {Object} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Response object
 */
const sendSuccessResponse = (res, data = {}, message = 'Thành công', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...data
  });
};

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @param {Object} additionalData - Additional error data
 * @returns {Object} Response object
 */
const sendErrorResponse = (res, message = 'Có lỗi xảy ra', statusCode = 400, additionalData = {}) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...additionalData
  });
};

/**
 * Create user data object for responses (removes sensitive information)
 * @param {Object} user - User object
 * @returns {Object} Sanitized user data
 */
const createUserData = (user) => ({
  id: user.id,
  username: user.username,
  firstName: user.firstName,
  lastName: user.lastName,
  avatarUrl: user.avatarUrl
});

/**
 * Validate pagination parameters
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @param {number} maxLimit - Maximum allowed limit
 * @returns {Object} Validated pagination parameters
 */
const validatePagination = (page = 1, limit = 10, maxLimit = 50) => {
  const validatedPage = Math.max(1, parseInt(page));
  const validatedLimit = Math.min(maxLimit, Math.max(1, parseInt(limit)));
  
  return {
    page: validatedPage,
    limit: validatedLimit,
    offset: (validatedPage - 1) * validatedLimit
  };
};

module.exports = {
  handleValidationErrors,
  handleServerError,
  sendSuccessResponse,
  sendErrorResponse,
  createUserData,
  validatePagination
};