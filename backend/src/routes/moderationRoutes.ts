import { Router } from 'express';
import { banUser, deleteJob, patchJob } from '../controllers/moderationController.js';
import { listUsers, getStats } from '../controllers/analyticsController.js';
import { isAdmin } from '../middlewares/authMiddlewares.js';

const router = Router();

router.delete('/jobs/:id', isAdmin, deleteJob);
router.patch('/jobs/:id', isAdmin, patchJob);
router.delete('/users/:id', isAdmin, banUser);
router.get('/users', isAdmin, listUsers);
router.get('/stats', isAdmin, getStats);

export default router;
