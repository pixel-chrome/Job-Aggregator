import { Router } from "express";
import { listOffers, listCities } from "../controllers/offerController.js";

const router = Router();

router.get("/cities", listCities);
router.get("/", listOffers);

export default router;