import { Router } from 'express';
import { getDashboard } from '../controllers/dashboard.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';

const router = Router();

// router.get(
//     '/getDashboard',
//     authMiddleware,
//     roleMiddleware('admin', 'analyst', 'viewer'),
//     getDashboard
// );

router.get('/getDashboard', authMiddleware, getDashboard);

export default router;
