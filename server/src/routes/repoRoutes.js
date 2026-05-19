const express = require('express');
const { getUserRepos } = require('../controllers/repoController');
const rateLimiter = require('../middleware/rateLimiter');

const router = express.Router();

router.get('/:username', rateLimiter, getUserRepos);

module.exports = router;
