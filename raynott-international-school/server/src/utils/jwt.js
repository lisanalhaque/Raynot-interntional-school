import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from './appError.js';

const getVerifiedSecret = () => {
  if (!env.jwtSecret || env.jwtSecret.length < 32) {
    throw new AppError('JWT authentication is not configured properly on the server', 500);
  }
  return env.jwtSecret;
};

export const signAuthToken = (user) => {
  return jwt.sign(
    {
      sub: String(user._id),
      role: user.role,
    },
    getVerifiedSecret(),
    {
      expiresIn: env.jwtExpiresIn,
      issuer: 'raynott-international-school',
      audience: 'raynott-school-portal',
    }
  );
};

export const verifyAuthToken = (token) => {
  return jwt.verify(token, getVerifiedSecret(), {
    issuer: 'raynott-international-school',
    audience: 'raynott-school-portal',
  });
};
