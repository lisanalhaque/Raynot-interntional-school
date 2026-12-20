import mongoose from 'mongoose';

const careerApplicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, match: /^\d{10}$/ },
    position: { type: String, required: true, trim: true, maxlength: 120 },
    qualification: { type: String, required: true, trim: true, maxlength: 120 },
    experienceYears: { type: Number, required: true, min: 0, max: 50 },
    coverNote: { type: String, trim: true, maxlength: 800, default: '' },
    resumeFile: {
      storedName: { type: String, trim: true, maxlength: 120 },
      mimeType: { type: String, trim: true, maxlength: 60 },
      size: { type: Number },
    },
  },
  { timestamps: true, strict: true }
);

export const CareerApplication = mongoose.model('CareerApplication', careerApplicationSchema);
