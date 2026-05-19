const express = require('express');
const { generatePortfolio, getPortfolio } = require('../controllers/portfolioController');
const rateLimiter = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/', rateLimiter, generatePortfolio);
router.get('/:username', getPortfolio);

module.exports = router;
