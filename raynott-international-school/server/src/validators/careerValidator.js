import { z } from 'zod';

export const careerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Full name is required').max(100),
    email: z.string().trim().email('Enter a valid email address').max(120),
    phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be 10 digits'),
    position: z.string().trim().min(2, 'Position is required').max(120),
    qualification: z.string().trim().min(2, 'Qualification is required').max(120),
    experienceYears: z.coerce.number().min(0, 'Invalid experience').max(50, 'Invalid experience'),
    coverNote: z.string().trim().max(800).optional().default(''),
    website: z.string().max(0, 'Invalid submission').optional(),
  })
  .strict();
