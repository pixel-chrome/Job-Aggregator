
import { Router } from 'express';
import { listUsers, getStats } from '../controllers/analyticsController.js';
import { isAdmin } from '../middlewares/authMiddlewares.js';
const router = Router();

// Protected routes - require authentication

router.get('/users', isAdmin, listUsers);
router.get('/stats', isAdmin, getStats);
export default router;
