import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.validatedBody;
  const record = await ContactMessage.create({ name, email, phone, subject, message });

  return sendSuccess(res, 201, 'Your message has been received. We will respond within 1 working day.', {
    id: record._id,
    createdAt: record.createdAt,
  });
});
