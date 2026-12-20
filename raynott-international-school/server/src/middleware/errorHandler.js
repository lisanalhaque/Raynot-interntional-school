import multer from 'multer';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export const errorHandler = (err, req, res, _next) => {
  let statusCode = err.statusCode || 500;
  let message = err.isOperational ? err.message : 'An unexpected server error occurred';
  let errors = err.errors || null;

  if (err instanceof multer.MulterError) {
    statusCode = 400;
    message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Uploaded file exceeds the 2 MB limit'
        : 'Invalid file upload';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Invalid input data';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource identifier';
  }

  if (statusCode >= 500) {
    logger.error(err.message, { path: req.originalUrl, method: req.method });
  }

  const responseBody = {
    success: false,
    message,
    data: errors ? { errors } : null,
  };

  if (env.nodeEnv === 'development' && statusCode >= 500 && err.stack) {
    responseBody.debug = err.message;
  }

  res.status(statusCode).json(responseBody);
};
