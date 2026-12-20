import { z } from 'zod';

export const campusVisitSchema = z
  .object({
    visitorName: z.string().trim().min(2, 'Name is required').max(100),
    phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be 10 digits'),
    email: z.string().trim().email('Enter a valid email address').max(120),
    preferredDate: z
      .string()
      .trim()
      .refine((val) => {
        const parsed = Date.parse(val);
        if (Number.isNaN(parsed)) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return parsed >= today.getTime();
      }, 'Preferred date must be today or in the future'),
    timeSlot: z.enum(['09:30 AM - 11:00 AM', '11:30 AM - 01:00 PM', '02:00 PM - 03:30 PM']),
    purpose: z.enum(['Campus Tour', 'Admissions Counselling', 'Principal Appointment']),
    notes: z.string().trim().max(400).optional().default(''),
    website: z.string().max(0, 'Invalid submission').optional(),
  })
  .strict();
