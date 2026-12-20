import { z } from 'zod';
import { ALLOWED_CLASSES, CLASS_AGE_BOUNDS, calculateAgeOnJuneFirst } from '../utils/constants.js';

const phoneRegex = /^\d{10}$/;
const pinRegex = /^\d{6}$/;
const honeypotField = z.string().max(0, 'Invalid submission').optional();

export const admissionSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Student name is required').max(100),
    dateOfBirth: z
      .string()
      .trim()
      .refine((val) => !Number.isNaN(Date.parse(val)), 'Enter a valid date of birth'),
    gender: z.enum(['Female', 'Male', 'Other']),
    classApplyingFor: z.enum(ALLOWED_CLASSES),
    previousSchool: z.string().trim().max(120).optional().default(''),
    bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
    fatherName: z.string().trim().min(2, 'Father name is required').max(100),
    motherName: z.string().trim().min(2, 'Mother name is required').max(100),
    occupation: z.string().trim().min(2, 'Occupation is required').max(100),
    phone: z.string().trim().regex(phoneRegex, 'Phone must be 10 digits'),
    email: z.string().trim().email('Enter a valid email address').max(120),
    fullAddress: z.string().trim().min(5, 'Full address is required').max(250),
    city: z.string().trim().min(2, 'City is required').max(80),
    state: z.string().trim().min(2, 'State is required').max(80),
    pinCode: z.string().trim().regex(pinRegex, 'PIN code must be 6 digits'),
    website: honeypotField,
  })
  .strict()
  .superRefine((data, ctx) => {
    // Enforce age bounds relative to June 1 of the target academic year.
    const age = calculateAgeOnJuneFirst(data.dateOfBirth);
    const bounds = CLASS_AGE_BOUNDS[data.classApplyingFor];
    if (age === null || !bounds || age < bounds[0] || age > bounds[1]) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dateOfBirth'],
        message: `Student age must be between ${bounds?.[0]} and ${bounds?.[1]} years for ${data.classApplyingFor}`,
      });
    }
  });

export const applicationNumberParamSchema = z
  .object({
    applicationNumber: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^RIS-\d{4}-\d{6}$/, 'Invalid application number format (expected RIS-YYYY-NNNNNN)'),
  })
  .strict();
