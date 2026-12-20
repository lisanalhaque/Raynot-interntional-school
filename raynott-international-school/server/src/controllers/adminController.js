import fs from 'node:fs';
import path from 'node:path';
import { Admission } from '../models/Admission.js';
import { CampusVisit } from '../models/CampusVisit.js';
import { CareerApplication } from '../models/CareerApplication.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { Enquiry } from '../models/Enquiry.js';
import { NewsItem } from '../models/NewsItem.js';
import { User, hashPassword } from '../models/User.js';
import { AppError } from '../utils/appError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

const parseLimit = (rawLimit, defaultLimit = 50) => {
  const num = Number(rawLimit);
  if (Number.isNaN(num) || num <= 0) return defaultLimit;
  return Math.min(Math.floor(num), 100);
};

export const getDashboardSummary = asyncHandler(async (_req, res) => {
  const [admissions, enquiries, campusVisits, contactMessages, careerApplications, users, news] =
    await Promise.all([
      Admission.countDocuments(),
      Enquiry.countDocuments(),
      CampusVisit.countDocuments(),
      ContactMessage.countDocuments(),
      CareerApplication.countDocuments(),
      User.countDocuments(),
      NewsItem.countDocuments(),
    ]);

  return sendSuccess(res, 200, 'Admin dashboard summary retrieved', {
    counts: {
      admissions,
      enquiries,
      campusVisits,
      contactMessages,
      careerApplications,
      users,
      news,
    },
  });
});

export const listAdmissions = asyncHandler(async (req, res) => {
  const limit = parseLimit(req.query.limit, 50);
  const items = await Admission.find().sort({ createdAt: -1 }).limit(limit).lean();
  return sendSuccess(res, 200, 'Admissions retrieved', items);
});

export const updateAdmissionStatus = asyncHandler(async (req, res) => {
  const { id } = req.validatedParams;
  const { status } = req.validatedBody;

  const updated = await Admission.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).lean();

  if (!updated) {
    throw new AppError('Admission application not found', 404);
  }

  return sendSuccess(res, 200, 'Admission status updated', updated);
});

export const downloadAdmissionDocument = asyncHandler(async (req, res) => {
  const { id, docKey } = req.validatedParams;
  const admission = await Admission.findById(id).select('documents').lean();
  if (!admission) {
    throw new AppError('Admission application not found', 404);
  }

  const fileRecord = admission.documents?.[docKey];
  if (!fileRecord?.storedName) {
    throw new AppError('Requested document is not attached', 404);
  }

  // Prevent path traversal by resolving strictly inside private uploads directory.
  const safeFileName = path.basename(fileRecord.storedName);
  const resolvedPath = path.resolve(UPLOADS_DIR, safeFileName);
  if (!resolvedPath.startsWith(UPLOADS_DIR) || !fs.existsSync(resolvedPath)) {
    throw new AppError('Document file is no longer available on disk', 404);
  }

  res.setHeader('Content-Type', fileRecord.mimeType || 'application/octet-stream');
  res.setHeader('Content-Disposition', `attachment; filename="${safeFileName}"`);
  return res.sendFile(resolvedPath);
});

export const listEnquiries = asyncHandler(async (req, res) => {
  const limit = parseLimit(req.query.limit, 50);
  const items = await Enquiry.find().sort({ createdAt: -1 }).limit(limit).lean();
  return sendSuccess(res, 200, 'Enquiries retrieved', items);
});

export const listCampusVisits = asyncHandler(async (req, res) => {
  const limit = parseLimit(req.query.limit, 50);
  const items = await CampusVisit.find().sort({ createdAt: -1 }).limit(limit).lean();
  return sendSuccess(res, 200, 'Campus visits retrieved', items);
});

export const listContactMessages = asyncHandler(async (req, res) => {
  const limit = parseLimit(req.query.limit, 50);
  const items = await ContactMessage.find().sort({ createdAt: -1 }).limit(limit).lean();
  return sendSuccess(res, 200, 'Contact messages retrieved', items);
});

export const listCareerApplications = asyncHandler(async (req, res) => {
  const limit = parseLimit(req.query.limit, 50);
  const items = await CareerApplication.find().sort({ createdAt: -1 }).limit(limit).lean();
  return sendSuccess(res, 200, 'Career applications retrieved', items);
});

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find()
    .select('name email role portalId isActive lastLoginAt createdAt')
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  return sendSuccess(res, 200, 'Users retrieved', users);
});

export const createUserByAdmin = asyncHandler(async (req, res) => {
  const { name, email, role, portalId, password } = req.validatedBody;
  const existing = await User.findOne({ email }).select('_id').lean();
  if (existing) {
    throw new AppError('A user with this email already exists', 409);
  }

  const passwordHash = await hashPassword(password);
  const created = await User.create({
    name,
    email,
    role,
    portalId,
    passwordHash,
  });

  return sendSuccess(res, 201, 'User account created successfully', {
    id: created._id,
    name: created.name,
    email: created.email,
    role: created.role,
    portalId: created.portalId,
    isActive: created.isActive,
  });
});

export const createNewsItem = asyncHandler(async (req, res) => {
  const { title, category, summary, content, featured } = req.validatedBody;
  const baseSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90);
  const slug = `${baseSlug}-${Date.now().toString().slice(-5)}`;

  const created = await NewsItem.create({
    slug,
    title,
    category,
    publishedAt: new Date(),
    summary,
    content,
    featured,
  });

  return sendSuccess(res, 201, 'News item published', created);
});
