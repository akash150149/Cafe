/**
 * Error Middleware
 * Global error handler — catches unhandled errors and returns
 * structured JSON responses to the client.
 */

/**
 * 404 Not Found handler — for unknown routes
 */
function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
}

/**
 * Global error handler
 * Must be registered LAST in Express middleware chain.
 */
function errorHandler(err, req, res, next) {
  // Default to 500 if status code wasn't set
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  console.error(`[${new Date().toISOString()}] Error:`, err.message);

  return res.status(statusCode).json({
    success: false,
    message: err.message || 'An unexpected error occurred',
    // Only expose stack trace in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}

module.exports = { notFound, errorHandler };
