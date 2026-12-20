import { Router } from 'express';
import { submitCareerApplication } from '../controllers/careerController.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import { upload } from '../middleware/upload.js';
import { validateBody } from '../middleware/validateRequest.js';
import { careerSchema } from '../validators/careerValidator.js';

const router = Router();

router.post(
  '/',
  formLimiter,
  upload.single('resume'),
  validateBody(careerSchema),
  submitCareerApplication
);

export default router;
