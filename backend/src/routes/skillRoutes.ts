import { Router } from 'express';
import * as SkillController from '../controllers/skillController.js';
import { requireAuth } from '../middlewares/authMiddlewares.js';

const router = Router();

// Public endpoint to get all available skills
router.get('/', SkillController.getAllSkills);

// Get user's skills
router.get('/user', requireAuth, SkillController.getUserSkills);

// Update user's skills
router.patch('/user', requireAuth, SkillController.updateUserSkills);

export default router;
