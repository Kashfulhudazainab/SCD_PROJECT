const express = require('express');
const { getUserProfile } = require('../controllers/userController');
const rateLimiter = require('../middleware/rateLimiter');

const router = express.Router();

router.get('/:username', rateLimiter, getUserProfile);

module.exports = router;
