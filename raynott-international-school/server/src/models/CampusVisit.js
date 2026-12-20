import mongoose from 'mongoose';

const campusVisitSchema = new mongoose.Schema(
  {
    visitorName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, match: /^\d{10}$/ },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    preferredDate: { type: Date, required: true },
    timeSlot: {
      type: String,
      required: true,
      enum: ['09:30 AM - 11:00 AM', '11:30 AM - 01:00 PM', '02:00 PM - 03:30 PM'],
    },
    purpose: {
      type: String,
      required: true,
      enum: ['Campus Tour', 'Admissions Counselling', 'Principal Appointment'],
    },
    notes: { type: String, trim: true, maxlength: 400, default: '' },
  },
  { timestamps: true, strict: true }
);

export const CampusVisit = mongoose.model('CampusVisit', campusVisitSchema);
