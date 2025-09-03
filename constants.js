/**
 * Application constants for Sticky Notes Assignment
 */

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Error Messages
const ERROR_MESSAGES = {
  // Authentication
  INVALID_CREDENTIALS: "Invalid email or password",
  UNAUTHORIZED: "Access denied. Please login.",
  TOKEN_EXPIRED: "Token has expired. Please login again.",
  INVALID_TOKEN: "Invalid token provided",

  // User
  USER_EXISTS: "User with this email already exists",
  USER_NOT_FOUND: "User not found",
  INVALID_EMAIL: "Please provide a valid email address",
  INVALID_PHONE: "Please provide a valid Egyptian phone number (01XXXXXXXXX)",
  INVALID_AGE: "Age must be between 18 and 60 years",

  // Password
  PASSWORD_REQUIRED: "Password is required",
  PASSWORD_MISMATCH: "Current password is incorrect",
  WEAK_PASSWORD:
    "Password must be at least 8 characters with uppercase, lowercase, and number",

  // Notes
  NOTE_NOT_FOUND: "Note not found",
  TITLE_UPPERCASE: "Title cannot be entirely uppercase",
  TITLE_REQUIRED: "Title is required",
  CONTENT_REQUIRED: "Content is required",
  UNAUTHORIZED_NOTE: "You can only access your own notes",

  // Validation
  REQUIRED_FIELDS: "Please provide all required fields",
  INVALID_ID: "Invalid ID format",

  // Server
  SERVER_ERROR: "Something went wrong on our end",
  DATABASE_ERROR: "Database connection error",
};

// Success Messages
const SUCCESS_MESSAGES = {
  // Authentication
  LOGIN_SUCCESS: "Login successful",
  LOGOUT_SUCCESS: "Logged out successfully",
  SIGNUP_SUCCESS: "Account created successfully",
  TOKEN_REFRESH: "Token refreshed successfully",

  // User
  PROFILE_UPDATED: "Profile updated successfully",
  PASSWORD_UPDATED: "Password updated successfully",
  PASSWORD_RESET_SENT: "Password reset email sent",
  PASSWORD_RESET_SUCCESS: "Password reset successful",
  USER_DELETED: "Account deleted successfully",

  // Notes
  NOTE_CREATED: "Note created successfully",
  NOTE_UPDATED: "Note updated successfully",
  NOTE_DELETED: "Note deleted successfully",
  NOTE_REPLACED: "Note replaced successfully",
  ALL_NOTES_UPDATED: "All notes updated successfully",
  ALL_NOTES_DELETED: "All notes deleted successfully",

  // Email
  EMAIL_SENT: "Email sent successfully",
};

// Validation Rules
const VALIDATION_RULES = {
  // User
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  PASSWORD_MIN_LENGTH: 8,
  AGE_MIN: 18,
  AGE_MAX: 60,

  // Notes
  TITLE_MIN_LENGTH: 1,
  TITLE_MAX_LENGTH: 100,
  CONTENT_MIN_LENGTH: 1,
  CONTENT_MAX_LENGTH: 5000,

  // Pagination
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

// Token Expiry Times
const TOKEN_EXPIRY = {
  ACCESS_TOKEN: "15m",
  REFRESH_TOKEN: "7d",
  RESET_TOKEN: "10m",
  EMAIL_VERIFICATION: "24h",
};

// Database Collections
const COLLECTIONS = {
  USERS: "users",
  NOTES: "notes",
};

// Email Templates
const EMAIL_SUBJECTS = {
  WELCOME: "Welcome to Sticky Notes! 🎉",
  PASSWORD_RESET: "Password Reset Request 🔐",
  PASSWORD_CHANGED: "Password Changed Successfully ✅",
};

// Regular Expressions
const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  EGYPTIAN_PHONE: /^(01)[0-9]{9}$/,
  STRONG_PASSWORD:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  MONGODB_ID: /^[0-9a-fA-F]{24}$/,
};

// API Endpoints
const API_ROUTES = {
  // Users
  USERS_BASE: "/users",
  USER_SIGNUP: "/users/signup",
  USER_LOGIN: "/users/login",
  USER_REFRESH: "/users/refresh-token",
  USER_PROFILE: "/users",
  USER_UPDATE_PASSWORD: "/users/update-password",
  USER_FORGOT_PASSWORD: "/users/forgot-password",
  USER_RESET_PASSWORD: "/users/reset-password",
  USER_LOGOUT: "/users/logout",
  USER_LOGOUT_ALL: "/users/logout-all",

  // Notes
  NOTES_BASE: "/notes",
  NOTES_PAGINATED: "/notes/paginate-sort",
  NOTES_BY_CONTENT: "/notes/note-by-content",
  NOTES_WITH_USER: "/notes/note-with-user",
  NOTES_AGGREGATE: "/notes/aggregate",
  NOTES_UPDATE_ALL: "/notes/all",
  NOTE_REPLACE: "/notes/replace/:noteId",
  NOTE_BY_ID: "/notes/:id",
};

// Application Settings
const APP_SETTINGS = {
  DEFAULT_TIMEZONE: "UTC",
  DATE_FORMAT: "YYYY-MM-DD HH:mm:ss",
  BCRYPT_SALT_ROUNDS: 10,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes in milliseconds
};

// Environment
const ENVIRONMENTS = {
  DEVELOPMENT: "development",
  PRODUCTION: "production",
  TEST: "test",
};

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES,
  TOKEN_EXPIRY,
  COLLECTIONS,
  EMAIL_SUBJECTS,
  REGEX_PATTERNS,
  API_ROUTES,
  APP_SETTINGS,
  ENVIRONMENTS,
};
