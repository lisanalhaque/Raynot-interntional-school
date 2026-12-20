import { z } from 'zod';
import {
  SELF_REGISTRATION_ROLES,
  STRONG_PASSWORD_MESSAGE,
  STRONG_PASSWORD_REGEX,
  USER_ROLES,
} from '../utils/constants.js';

const passwordSchema = z
  .string()
  .min(10, STRONG_PASSWORD_MESSAGE)
  .max(72, 'Password must not exceed 72 characters')
  .regex(STRONG_PASSWORD_REGEX, STRONG_PASSWORD_MESSAGE);

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Full name is required').max(100),
    email: z.string().trim().email('Enter a valid email address').max(120),
    role: z.enum(SELF_REGISTRATION_ROLES).default('parent'),
    portalId: z.string().trim().max(30).optional().default(''),
    password: passwordSchema,
    website: z.string().max(0, 'Invalid submission').optional(),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z.string().trim().email('Enter a valid email address').max(120),
    password: z.string().min(1, 'Password is required').max(72),
    expectedRole: z.enum(USER_ROLES).optional(),
  })
  .strict();
