import { Enquiry } from '../models/Enquiry.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createEnquiry = asyncHandler(async (req, res) => {
  const { parentName, studentName, classApplyingFor, phone, email, message } = req.validatedBody;
  const enquiry = await Enquiry.create({
    parentName,
    studentName,
    classApplyingFor,
    phone,
    email,
    message,
  });

  return sendSuccess(res, 201, 'Thank you. Our admissions desk will contact you shortly.', {
    id: enquiry._id,
    createdAt: enquiry.createdAt,
  });
});
