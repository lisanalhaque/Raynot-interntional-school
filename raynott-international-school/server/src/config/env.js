import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (value) => {
  const defaults = ['http://localhost:5173', 'https://raynot-interntional-school.vercel.app'];
  const configured = (value || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return [...new Set([...defaults, ...configured])];
};

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/raynott_school',
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
};
