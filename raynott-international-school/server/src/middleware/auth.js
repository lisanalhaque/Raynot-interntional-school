import { User } from '../models/User.js';
import { AppError } from '../utils/appError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAuthToken } from '../utils/jwt.js';

export const authenticate = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication required. Please sign in.', 401);
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError('Authentication token is missing.', 401);
  }

  let decoded;
  try {
    decoded = verifyAuthToken(token);
  } catch {
    throw new AppError('Invalid or expired session token. Please sign in again.', 401);
  }

  const user = await User.findById(decoded.sub).select('-passwordHash').lean();
  if (!user || !user.isActive) {
    throw new AppError('Account is inactive or no longer exists.', 401);
  }

  // Invalidate tokens issued before the user's most recent password change.
  if (user.passwordChangedAt && decoded.iat) {
    const changedAtSeconds = Math.floor(new Date(user.passwordChangedAt).getTime() / 1000);
    if (decoded.iat < changedAtSeconds) {
      throw new AppError('Password was recently updated. Please sign in again.', 401);
    }
  }

  req.user = user;
  return next();
});

export const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to access this resource.', 403));
    }
    return next();
  };
};
