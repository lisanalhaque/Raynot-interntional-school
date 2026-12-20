import { AppError } from '../utils/appError.js';
import { cleanupUploadedFiles } from './upload.js';

export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    cleanupUploadedFiles(req);
    const fieldErrors = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || 'form';
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return next(new AppError('Please check the submitted fields', 400, fieldErrors));
  }
  req.validatedBody = result.data;
  return next();
};

export const validateParams = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return next(new AppError(result.error.issues[0]?.message || 'Invalid parameter', 400));
  }
  req.validatedParams = result.data;
  return next();
};
