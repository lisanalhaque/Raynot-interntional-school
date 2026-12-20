import { Router } from 'express';
import adminRoutes from './adminRoutes.js';
import admissionRoutes from './admissionRoutes.js';
import authRoutes from './authRoutes.js';
import campusVisitRoutes from './campusVisitRoutes.js';
import careerRoutes from './careerRoutes.js';
import contactRoutes from './contactRoutes.js';
import enquiryRoutes from './enquiryRoutes.js';
import healthRoutes from './healthRoutes.js';
import newsRoutes from './newsRoutes.js';
import portalRoutes from './portalRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/portal', portalRoutes);
router.use('/admissions', admissionRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/campus-visits', campusVisitRoutes);
router.use('/contact', contactRoutes);
router.use('/careers', careerRoutes);
router.use('/news', newsRoutes);
router.use('/health', healthRoutes);

export default router;
