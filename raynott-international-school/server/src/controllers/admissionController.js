import { Admission } from '../models/Admission.js';
import { AppError } from '../utils/appError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { generateApplicationNumber } from '../utils/generateApplicationNumber.js';
import { cleanupUploadedFiles } from '../middleware/upload.js';

const toFileMeta = (fileArr) => {
  const file = Array.isArray(fileArr) ? fileArr[0] : null;
  if (!file) return undefined;
  return {
    storedName: file.filename,
    mimeType: file.mimetype,
    size: file.size,
  };
};

export const submitAdmission = asyncHandler(async (req, res) => {
  const data = req.validatedBody;
  const documents = {
    birthCertificate: toFileMeta(req.files?.birthCertificate),
    marksCard: toFileMeta(req.files?.marksCard),
    studentPhoto: toFileMeta(req.files?.studentPhoto),
  };

  let created = null;
  let attempts = 0;

  // Retry sequence generation only if a duplicate applicationNumber occurs.
  while (!created && attempts < 3) {
    attempts += 1;
    const applicationNumber = await generateApplicationNumber();
    try {
      created = await Admission.create({
        applicationNumber,
        status: 'Received',
        student: {
          fullName: data.fullName,
          dateOfBirth: new Date(data.dateOfBirth),
          gender: data.gender,
          classApplyingFor: data.classApplyingFor,
          previousSchool: data.previousSchool,
          bloodGroup: data.bloodGroup,
        },
        parent: {
          fatherName: data.fatherName,
          motherName: data.motherName,
          occupation: data.occupation,
          phone: data.phone,
          email: data.email,
        },
        address: {
          fullAddress: data.fullAddress,
          city: data.city,
          state: data.state,
          pinCode: data.pinCode,
        },
        documents,
      });
    } catch (err) {
      if (err.code !== 11000 || attempts >= 3) {
        cleanupUploadedFiles(req);
        throw err;
      }
    }
  }

  return sendSuccess(res, 201, 'Admission application submitted successfully', {
    applicationNumber: created.applicationNumber,
    status: created.status,
  });
});

// Returns application status only; personal, parent, and address fields are never projected.
export const getAdmissionStatus = asyncHandler(async (req, res) => {
  const { applicationNumber } = req.validatedParams;
  const record = await Admission.findOne({ applicationNumber })
    .select('applicationNumber status updatedAt -_id')
    .lean();

  if (!record) {
    throw new AppError('No application found with that application number', 404);
  }

  return sendSuccess(res, 200, 'Application status retrieved', record);
});
