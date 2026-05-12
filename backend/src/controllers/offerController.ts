import { Request, Response } from "express";
import * as offerService from "../services/offerService.js";

export const listOffers = async (req: Request, res: Response) => {
  try {
    const limitParam = req.query.limit as string | undefined;
    const cursorParam = req.query.cursor as string | undefined;

    const limit = limitParam ? Number(limitParam) : undefined;

    const cursor = cursorParam && cursorParam.trim().length > 0 ? cursorParam : undefined;

    const result = await offerService.getOffers(cursor, limit);

    res.json({ data: { offers: result.offers, nextCursor: result.nextCursor, total: result.total } });
  } catch (error) {
    console.error("Erreur impossible de récupérer les offres:", error);
    res.status(500).json({ error: "Impossible de récupérer les offres" });
  }
};