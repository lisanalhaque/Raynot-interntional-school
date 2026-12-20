import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';

let server;

const startServer = async () => {
  try {
    if (!env.jwtSecret || env.jwtSecret.length < 32) {
      throw new Error('JWT_SECRET must be set in .env and be at least 32 characters long');
    }
    await connectDatabase();
    server = app.listen(env.port, () => {
      logger.info(`Raynott API listening on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    logger.error('Failed to start server', { message: err.message });
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  logger.info(`Received ${signal}. Shutting down gracefully.`);
  if (server) {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  } else {
    await disconnectDatabase();
    process.exit(0);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled promise rejection', { message: err?.message });
  shutdown('unhandledRejection');
});

startServer();
