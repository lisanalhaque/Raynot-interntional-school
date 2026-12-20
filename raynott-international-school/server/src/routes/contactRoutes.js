import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import { validateBody } from '../middleware/validateRequest.js';
import { contactSchema } from '../validators/contactValidator.js';

const router = Router();

router.post('/', formLimiter, validateBody(contactSchema), submitContactMessage);

export default router;
