import mongoose from 'mongoose';
import { sendSuccess } from '../utils/apiResponse.js';

export const getHealth = (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  return sendSuccess(res, 200, 'Server is healthy', {
    status: 'ok',
    database: dbReady ? 'connected' : 'disconnected',
  });
};
