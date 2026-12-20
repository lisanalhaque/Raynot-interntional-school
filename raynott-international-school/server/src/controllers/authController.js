import { User, hashPassword } from '../models/User.js';
import { AppError } from '../utils/appError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { signAuthToken } from '../utils/jwt.js';

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  portalId: user.portalId,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, role, portalId, password } = req.validatedBody;
  const existing = await User.findOne({ email }).select('_id').lean();
  if (existing) {
    throw new AppError('An account with this email already exists', 409);
  }

  const passwordHash = await hashPassword(password);
  const created = await User.create({
    name,
    email,
    role,
    portalId,
    passwordHash,
  });

  const token = signAuthToken(created);

  return sendSuccess(res, 201, 'Account registered successfully', {
    token,
    user: formatUser(created),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, expectedRole } = req.validatedBody;

  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  if (!user.isActive) {
    throw new AppError('This account has been deactivated. Contact the school administrator.', 403);
  }

  if (expectedRole && user.role !== expectedRole) {
    throw new AppError(
      `This portal is for ${expectedRole} accounts. Please sign in with a ${expectedRole} account.`,
      403
    );
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = signAuthToken(user);

  return sendSuccess(res, 200, 'Signed in successfully', {
    token,
    user: formatUser(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, 'Authenticated user profile', {
    user: formatUser(req.user),
  });
});
