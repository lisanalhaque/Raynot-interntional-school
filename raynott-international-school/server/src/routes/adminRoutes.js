import { Router } from 'express';
import {
  createNewsItem,
  createUserByAdmin,
  downloadAdmissionDocument,
  getDashboardSummary,
  listAdmissions,
  listCampusVisits,
  listCareerApplications,
  listContactMessages,
  listEnquiries,
  listUsers,
  updateAdmissionStatus,
} from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateBody, validateParams } from '../middleware/validateRequest.js';
import {
  admissionDocumentParamSchema,
  createNewsItemSchema,
  createUserByAdminSchema,
  objectIdParamSchema,
  updateAdmissionStatusSchema,
} from '../validators/adminValidator.js';

const router = Router();

// Every admin endpoint requires a verified JWT and the 'admin' role.
router.use(authenticate, authorize('admin'));

router.get('/dashboard', getDashboardSummary);
router.get('/admissions', listAdmissions);
router.patch(
  '/admissions/:id/status',
  validateParams(objectIdParamSchema),
  validateBody(updateAdmissionStatusSchema),
  updateAdmissionStatus
);
router.get(
  '/admissions/:id/documents/:docKey',
  validateParams(admissionDocumentParamSchema),
  downloadAdmissionDocument
);
router.get('/enquiries', listEnquiries);
router.get('/campus-visits', listCampusVisits);
router.get('/contact-messages', listContactMessages);
router.get('/careers', listCareerApplications);
router.get('/users', listUsers);
router.post('/users', validateBody(createUserByAdminSchema), createUserByAdmin);
router.post('/news', validateBody(createNewsItemSchema), createNewsItem);

export default router;
