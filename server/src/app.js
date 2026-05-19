const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const userRoutes = require('./routes/userRoutes');
const repoRoutes = require('./routes/repoRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const logger = require('./middleware/logger');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(logger);

// Routes
app.use('/api/user', userRoutes);
app.use('/api/repos', repoRoutes);
app.use('/api/portfolio', portfolioRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is healthy', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found', data: null });
});

// Error handler (must be last)
app.use(errorMiddleware);

module.exports = app;
