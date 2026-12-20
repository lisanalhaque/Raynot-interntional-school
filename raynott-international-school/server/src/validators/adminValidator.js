import { z } from 'zod';
import {
  ADMISSION_STATUSES,
  STRONG_PASSWORD_MESSAGE,
  STRONG_PASSWORD_REGEX,
  USER_ROLES,
} from '../utils/constants.js';

export const objectIdParamSchema = z
  .object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid record identifier'),
  })
  .strict();

export const admissionDocumentParamSchema = z
  .object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid record identifier'),
    docKey: z.enum(['birthCertificate', 'marksCard', 'studentPhoto']),
  })
  .strict();

export const updateAdmissionStatusSchema = z
  .object({
    status: z.enum(ADMISSION_STATUSES),
  })
  .strict();

export const createUserByAdminSchema = z
  .object({
    name: z.string().trim().min(2, 'Full name is required').max(100),
    email: z.string().trim().email('Enter a valid email address').max(120),
    role: z.enum(USER_ROLES),
    portalId: z.string().trim().max(30).optional().default(''),
    password: z
      .string()
      .min(10, STRONG_PASSWORD_MESSAGE)
      .max(72, 'Password must not exceed 72 characters')
      .regex(STRONG_PASSWORD_REGEX, STRONG_PASSWORD_MESSAGE),
  })
  .strict();

export const createNewsItemSchema = z
  .object({
    title: z.string().trim().min(5, 'Title is required').max(160),
    category: z.enum(['Academics', 'Events', 'Sports', 'Achievements', 'Circulars']),
    summary: z.string().trim().min(10, 'Summary is required').max(320),
    content: z.string().trim().min(20, 'Content is required').max(2000),
    featured: z.boolean().optional().default(false),
  })
  .strict();
