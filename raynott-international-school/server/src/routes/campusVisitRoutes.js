import { Router } from 'express';
import { scheduleCampusVisit } from '../controllers/campusVisitController.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import { validateBody } from '../middleware/validateRequest.js';
import { campusVisitSchema } from '../validators/campusVisitValidator.js';

const router = Router();

router.post('/', formLimiter, validateBody(campusVisitSchema), scheduleCampusVisit);

export default router;
