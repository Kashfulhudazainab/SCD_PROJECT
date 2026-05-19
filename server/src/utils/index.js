/**
 * Build a consistent API response object
 */
const apiResponse = (success, message, data = null) => ({ success, message, data });

/**
 * Sanitize a GitHub username string
 */
const sanitizeUsername = (username) =>
  String(username || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');

/**
 * Check if a cached DB document is still fresh
 * @param {Date} fetchedAt
 * @param {number} ttlMs - time-to-live in milliseconds (default 10 min)
 */
const isFresh = (fetchedAt, ttlMs = 10 * 60 * 1000) =>
  fetchedAt && Date.now() - new Date(fetchedAt).getTime() < ttlMs;

module.exports = { apiResponse, sanitizeUsername, isFresh };
