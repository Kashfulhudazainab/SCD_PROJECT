const githubService = require('../services/githubService');
const User = require('../models/User');

const getUserProfile = async (req, res, next) => {
  try {
    const { username } = req.params;

    if (!username || username.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Username is required', data: null });
    }

    const sanitizedUsername = username.trim().toLowerCase();

    // Check DB cache (fresh within 10 min)
    const existing = await User.findOne({ username: sanitizedUsername });
    const cacheExpired =
      !existing ||
      Date.now() - new Date(existing.fetchedAt).getTime() > 10 * 60 * 1000;

    if (existing && !cacheExpired) {
      return res.json({ success: true, message: 'User fetched from cache', data: existing });
    }

    const userData = await githubService.fetchUserProfile(sanitizedUsername);

    const user = await User.findOneAndUpdate(
      { username: sanitizedUsername },
      { ...userData, fetchedAt: new Date() },
      { upsert: true, new: true, runValidators: true }
    );

    res.json({ success: true, message: 'User profile fetched successfully', data: user });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserProfile };
