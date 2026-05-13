import { Router } from "express";
import { listOffers } from "../controllers/offerController.js";

const router = Router();

router.get("/", listOffers);

export default router;