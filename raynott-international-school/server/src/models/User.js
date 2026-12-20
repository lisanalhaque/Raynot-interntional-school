import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { USER_ROLES } from '../utils/constants.js';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    role: {
      type: String,
      required: true,
      enum: USER_ROLES,
      default: 'parent',
    },
    portalId: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 30,
      default: '',
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    passwordChangedAt: {
      type: Date,
      default: Date.now,
    },
    lastLoginAt: {
      type: Date,
    },
  },
  { timestamps: true, strict: true }
);

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

export const hashPassword = async (plainPassword) => {
  return bcrypt.hash(plainPassword, 12);
};

export const User = mongoose.model('User', userSchema);
