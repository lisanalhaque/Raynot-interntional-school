import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiryController.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import { validateBody } from '../middleware/validateRequest.js';
import { enquirySchema } from '../validators/enquiryValidator.js';

const router = Router();

router.post('/', formLimiter, validateBody(enquirySchema), createEnquiry);

export default router;
