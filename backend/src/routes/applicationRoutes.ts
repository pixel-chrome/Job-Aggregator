import { Router } from "express";
import { createApplication, listApplications } from "../controllers/applicationController.js";
import { requireAuth } from "../middlewares/authMiddlewares.js";

const router = Router();

// List applications for authenticated user
router.get("/", requireAuth, listApplications);
// Protect creation of applications: user must be authenticated
router.post("/", requireAuth, createApplication);

export default router;
