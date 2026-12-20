import mongoose from 'mongoose';
import { ALLOWED_CLASSES } from '../utils/constants.js';

const enquirySchema = new mongoose.Schema(
  {
    parentName: { type: String, required: true, trim: true, maxlength: 100 },
    studentName: { type: String, required: true, trim: true, maxlength: 100 },
    classApplyingFor: { type: String, required: true, enum: ALLOWED_CLASSES },
    phone: { type: String, required: true, trim: true, match: /^\d{10}$/ },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    message: { type: String, trim: true, maxlength: 600, default: '' },
  },
  { timestamps: true, strict: true }
);

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
