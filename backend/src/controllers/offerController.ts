import { Request, Response } from "express";
import * as offerService from "../services/offerService.js";

export const listOffers = async (req: Request, res: Response) => {
  try {
    const offers = await offerService.getOffers();
    res.json({ data: offers });
  } catch (error) {
    console.error("Erreur impossible de récupérer les offres:", error);
    res.status(500).json({ error: "Impossible de récupérer les offres" });
  }
}