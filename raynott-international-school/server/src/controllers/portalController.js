import { Admission } from '../models/Admission.js';
import { Enquiry } from '../models/Enquiry.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getParentPortalData = asyncHandler(async (req, res) => {
  const email = req.user.email;
  const [applications, enquiries] = await Promise.all([
    Admission.find({ 'parent.email': email })
      .select('applicationNumber status student.fullName student.classApplyingFor createdAt updatedAt -_id')
      .sort({ createdAt: -1 })
      .lean(),
    Enquiry.find({ email })
      .select('studentName classApplyingFor message createdAt -_id')
      .sort({ createdAt: -1 })
      .lean(),
  ]);

  return sendSuccess(res, 200, 'Parent portal data retrieved', {
    user: { name: req.user.name, email: req.user.email, role: req.user.role },
    applications,
    enquiries,
  });
});

export const getStudentPortalData = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, 'Student portal data retrieved', {
    user: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      portalId: req.user.portalId,
    },
    upcomingAssessments: [
      { subject: 'Mathematics', title: 'Trigonometric Applications Worksheet', due: '15 Jan 2027' },
      { subject: 'Physics', title: 'Optics Ray Diagram Lab Record', due: '18 Jan 2027' },
      { subject: 'English', title: 'Persuasive Essay Draft', due: '20 Jan 2027' },
    ],
  });
});

export const getStaffPortalData = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, 'Staff portal data retrieved', {
    user: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      portalId: req.user.portalId,
    },
    staffNotices: [
      {
        code: 'STF-2026-14',
        title: 'Term 2 Moderation & Lab Safety Checklist Review',
        date: '14 Dec 2026',
      },
      {
        code: 'STF-2026-11',
        title: 'Pre-Board Invigilation & Evaluation Roster Published',
        date: '05 Dec 2026',
      },
    ],
  });
});
