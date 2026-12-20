import { z } from 'zod';
import { ALLOWED_CLASSES } from '../utils/constants.js';

export const enquirySchema = z
  .object({
    parentName: z.string().trim().min(2, 'Parent name is required').max(100),
    studentName: z.string().trim().min(2, 'Student name is required').max(100),
    classApplyingFor: z.enum(ALLOWED_CLASSES),
    phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be 10 digits'),
    email: z.string().trim().email('Enter a valid email address').max(120),
    message: z.string().trim().max(600).optional().default(''),
    website: z.string().max(0, 'Invalid submission').optional(),
  })
  .strict();
