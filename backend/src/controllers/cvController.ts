import { Request, Response } from 'express';
import type { AuthenticatedRequest } from '../middlewares/authMiddlewares.js';
import { generateCvForUser } from '../services/cvService.js';
import { getCvTemplateHtml, getSampleCvPdf } from '../services/cvTemplateService.js';

type CvOfferInput = {
  titre?: string;
  societe?: string;
  mots_cles?: string[];
  offer_match?: string;
};

export const generateMyCv = async (req: Request, res: Response) => {
  try {
    const authRequest = req as AuthenticatedRequest;
    const userId = authRequest.auth?.userId;

    if (typeof userId !== 'number') {
      return res.status(401).json({ message: 'Vous devez être connecté pour générer un CV.' });
    }

    const offer = (req.body ?? {}) as CvOfferInput;
    const result = await generateCvForUser(userId, offer);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${result.fileName}"`);
    return res.status(200).send(result.buffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Impossible de générer le CV';
    return res.status(500).json({ message });
  }
};

export const getCvTemplate = async (_req: Request, res: Response) => {
  try {
    const html = await getCvTemplateHtml();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(html);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Impossible de charger le template';
    return res.status(500).json({ message });
  }
};

export const getSampleCv = async (_req: Request, res: Response) => {
  try {
    const buffer = await getSampleCvPdf();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="CV_Sophie_Martin.pdf"');
    return res.status(200).send(buffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Impossible de charger le CV exemple';
    return res.status(500).json({ message });
  }
};
