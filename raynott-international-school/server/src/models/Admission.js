import mongoose from 'mongoose';
import { ADMISSION_STATUSES, ALLOWED_CLASSES } from '../utils/constants.js';

const fileRecordSchema = new mongoose.Schema(
  {
    storedName: { type: String, required: true, trim: true, maxlength: 120 },
    mimeType: { type: String, required: true, trim: true, maxlength: 60 },
    size: { type: Number, required: true },
  },
  { _id: false, strict: true }
);

const admissionSchema = new mongoose.Schema(
  {
    applicationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: 24,
    },
    status: {
      type: String,
      enum: ADMISSION_STATUSES,
      default: 'Received',
    },
    student: {
      fullName: { type: String, required: true, trim: true, maxlength: 100 },
      dateOfBirth: { type: Date, required: true },
      gender: { type: String, required: true, enum: ['Female', 'Male', 'Other'] },
      classApplyingFor: { type: String, required: true, enum: ALLOWED_CLASSES },
      previousSchool: { type: String, trim: true, maxlength: 120, default: '' },
      bloodGroup: {
        type: String,
        required: true,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      },
    },
    parent: {
      fatherName: { type: String, required: true, trim: true, maxlength: 100 },
      motherName: { type: String, required: true, trim: true, maxlength: 100 },
      occupation: { type: String, required: true, trim: true, maxlength: 100 },
      phone: { type: String, required: true, trim: true, match: /^\d{10}$/ },
      email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    },
    address: {
      fullAddress: { type: String, required: true, trim: true, maxlength: 250 },
      city: { type: String, required: true, trim: true, maxlength: 80 },
      state: { type: String, required: true, trim: true, maxlength: 80 },
      pinCode: { type: String, required: true, trim: true, match: /^\d{6}$/ },
    },
    documents: {
      birthCertificate: { type: fileRecordSchema, required: false },
      marksCard: { type: fileRecordSchema, required: false },
      studentPhoto: { type: fileRecordSchema, required: false },
    },
  },
  { timestamps: true, strict: true }
);

export const Admission = mongoose.model('Admission', admissionSchema);
