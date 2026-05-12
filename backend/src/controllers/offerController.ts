import { Request, Response } from "express";
import * as offerService from "../services/offerService.js";

export const listOffers = async (req: Request, res: Response) => {
  try {
    const limitParam = req.query.limit as string | undefined;
    const cursorParam = req.query.cursor as string | undefined;
    const qParam = req.query.q as string | undefined;
    const locationParam = req.query.location as string | undefined;
  const experienceParam = req.query.experience as string | undefined;
  const sortParam = req.query.sort as string | undefined;
    const salaryMinParam = req.query.salaryMin as string | undefined;
    const salaryMaxParam = req.query.salaryMax as string | undefined;

    const limit = limitParam ? Number(limitParam) : undefined;

    const cursor = cursorParam && cursorParam.trim().length > 0 ? cursorParam : undefined;

    const filters = {
      q: qParam,
      location: locationParam,
      experience: experienceParam,
      sort: sortParam,
      salaryMin: salaryMinParam ? Number(salaryMinParam) : undefined,
      salaryMax: salaryMaxParam ? Number(salaryMaxParam) : undefined,
    };

    const result = await offerService.getOffers(cursor, limit, filters);

    res.json({ data: { offers: result.offers, nextCursor: result.nextCursor, total: result.total } });
  } catch (error) {
    console.error("Erreur impossible de récupérer les offres:", error);
    res.status(500).json({ error: "Impossible de récupérer les offres" });
  }
};