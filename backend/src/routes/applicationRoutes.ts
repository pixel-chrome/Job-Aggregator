import { Router } from "express";
import { createApplication, listApplications } from "../controllers/applicationController.js";

const router = Router();

router.get("/", listApplications);
router.post("/", createApplication);

export default router;
