import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { AppError } from '../utils/appError.js';

const uploadDir = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const ALLOWED_MIME_EXTENSIONS = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
  'application/pdf': ['.pdf'],
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${crypto.randomUUID()}${ext}`;
    cb(null, safeName);
  },
});

const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts = ALLOWED_MIME_EXTENSIONS[file.mimetype];
  if (!allowedExts || !allowedExts.includes(ext)) {
    cb(new AppError('Only JPG, PNG, WebP images or PDF files are allowed', 400));
    return;
  }
  cb(null, true);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 3,
  },
});

export const cleanupUploadedFiles = (req) => {
  const filesToDelete = [];
  if (req.file?.path) {
    filesToDelete.push(req.file.path);
  }
  if (req.files && typeof req.files === 'object') {
    Object.values(req.files).forEach((group) => {
      if (Array.isArray(group)) {
        group.forEach((f) => {
          if (f?.path) filesToDelete.push(f.path);
        });
      }
    });
  }
  filesToDelete.forEach((filePath) => {
    fs.promises.unlink(filePath).catch(() => {});
  });
};
