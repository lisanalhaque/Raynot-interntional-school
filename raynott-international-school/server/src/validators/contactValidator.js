import { z } from 'zod';

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, 'Name is required').max(100),
    email: z.string().trim().email('Enter a valid email address').max(120),
    phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be 10 digits'),
    subject: z.string().trim().min(3, 'Subject is required').max(120),
    message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000),
    website: z.string().max(0, 'Invalid submission').optional(),
  })
  .strict();
