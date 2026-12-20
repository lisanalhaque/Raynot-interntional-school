import { Router } from 'express';
import {
  getParentPortalData,
  getStaffPortalData,
  getStudentPortalData,
} from '../controllers/portalController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/parent', authorize('parent', 'admin'), getParentPortalData);
router.get('/student', authorize('student', 'admin'), getStudentPortalData);
router.get('/staff', authorize('staff', 'admin'), getStaffPortalData);

export default router;
