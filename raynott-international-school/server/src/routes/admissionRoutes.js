import { Router } from 'express';
import { submitAdmission, getAdmissionStatus } from '../controllers/admissionController.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import { upload } from '../middleware/upload.js';
import { validateBody, validateParams } from '../middleware/validateRequest.js';
import { admissionSchema, applicationNumberParamSchema } from '../validators/admissionValidator.js';

const router = Router();

const uploadDocuments = upload.fields([
  { name: 'birthCertificate', maxCount: 1 },
  { name: 'marksCard', maxCount: 1 },
  { name: 'studentPhoto', maxCount: 1 },
]);

router.post('/', formLimiter, uploadDocuments, validateBody(admissionSchema), submitAdmission);
router.get(
  '/status/:applicationNumber',
  validateParams(applicationNumberParamSchema),
  getAdmissionStatus
);

export default router;
