import { CampusVisit } from '../models/CampusVisit.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const scheduleCampusVisit = asyncHandler(async (req, res) => {
  const { visitorName, phone, email, preferredDate, timeSlot, purpose, notes } = req.validatedBody;
  const visit = await CampusVisit.create({
    visitorName,
    phone,
    email,
    preferredDate: new Date(preferredDate),
    timeSlot,
    purpose,
    notes,
  });

  return sendSuccess(res, 201, 'Campus visit request confirmed.', {
    id: visit._id,
    preferredDate: visit.preferredDate,
    timeSlot: visit.timeSlot,
  });
});
