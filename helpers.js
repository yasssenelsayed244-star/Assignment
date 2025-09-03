const jwt = require("jsonwebtoken");
const crypto = require("crypto");

/**
 * Simple utility functions for Sticky Notes Assignment
 */

/**
 * Generate JWT tokens (Access + Refresh)
 */
const generateTokens = (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

/**
 * Generate password reset token
 */
const generateResetToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

/**
 * Format user response (remove sensitive data)
 */
const formatUserResponse = (user) => {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.getDecryptedPhone ? user.getDecryptedPhone() : user.phone,
    age: user.age,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

/**
 * Format note response
 */
const formatNoteResponse = (note) => {
  return {
    id: note._id,
    title: note.title,
    content: note.content,
    userId: note.userId,
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
  };
};

/**
 * Validate email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate Egyptian phone number
 */
const isValidPhone = (phone) => {
  const phoneRegex = /^(01)[0-9]{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Clean phone number (remove non-digits)
 */
const cleanPhone = (phone) => {
  return phone.replace(/\D/g, "");
};

/**
 * Check if title is all uppercase
 */
const isTitleAllUppercase = (title) => {
  return title === title.toUpperCase() && title.length > 0;
};

/**
 * Pagination helper
 */
const getPaginationData = (page, limit, total) => {
  const currentPage = parseInt(page) || 1;
  const itemsPerPage = parseInt(limit) || 10;
  const totalPages = Math.ceil(total / itemsPerPage);
  const skip = (currentPage - 1) * itemsPerPage;

  return {
    currentPage,
    totalPages,
    totalItems: total,
    itemsPerPage,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
    skip,
  };
};

/**
 * Success response helper
 */
const successResponse = (message, data = null) => {
  return {
    success: true,
    message,
    ...(data && { data }),
    timestamp: new Date().toISOString(),
  };
};

/**
 * Error response helper
 */
const errorResponse = (message, statusCode = 400) => {
  return {
    success: false,
    error: message,
    statusCode,
    timestamp: new Date().toISOString(),
  };
};

/**
 * Async error handler wrapper
 */
const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Generate random string
 */
const generateRandomString = (length = 10) => {
  return crypto.randomBytes(length).toString("hex").substring(0, length);
};

/**
 * Calculate password strength
 */
const getPasswordStrength = (password) => {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
  return {
    score,
    level: levels[score] || "Very Weak",
    isStrong: score >= 4,
  };
};

/**
 * Format time duration
 */
const formatDuration = (milliseconds) => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
  return `${seconds}s`;
};

/**
 * Check if user owns resource
 */
const isResourceOwner = (resourceUserId, currentUserId) => {
  return resourceUserId.toString() === currentUserId.toString();
};

module.exports = {
  generateTokens,
  generateResetToken,
  formatUserResponse,
  formatNoteResponse,
  isValidEmail,
  isValidPhone,
  cleanPhone,
  isTitleAllUppercase,
  getPaginationData,
  successResponse,
  errorResponse,
  catchAsync,
  generateRandomString,
  getPasswordStrength,
  formatDuration,
  isResourceOwner,
};
