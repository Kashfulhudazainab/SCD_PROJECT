const errorMiddleware = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  console.error(err.stack);

  const status = err.statusCode || err.status || 500;
  const message =
    err.message || 'An unexpected server error occurred.';

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: Object.values(err.errors).map((e) => e.message).join(', '),
      data: null,
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate key error.',
      data: null,
    });
  }

  res.status(status).json({ success: false, message, data: null });
};

module.exports = errorMiddleware;
