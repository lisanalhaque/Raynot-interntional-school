import { CareerApplication } from '../models/CareerApplication.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { cleanupUploadedFiles } from '../middleware/upload.js';

export const submitCareerApplication = asyncHandler(async (req, res) => {
  const { fullName, email, phone, position, qualification, experienceYears, coverNote } =
    req.validatedBody;

  const resumeFile = req.file
    ? {
        storedName: req.file.filename,
        mimeType: req.file.mimetype,
        size: req.file.size,
      }
    : undefined;

  try {
    const application = await CareerApplication.create({
      fullName,
      email,
      phone,
      position,
      qualification,
      experienceYears,
      coverNote,
      resumeFile,
    });

    return sendSuccess(res, 201, 'Career application submitted successfully.', {
      id: application._id,
      position: application.position,
    });
  } catch (err) {
    cleanupUploadedFiles(req);
    throw err;
  }
});
