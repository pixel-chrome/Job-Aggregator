import { Request, Response } from 'express';
import * as ModerationService from '../services/moderationService.js';
import { Prisma } from '../utils/prisma.js';

const isKnownPrismaError = (error: unknown): error is Prisma.PrismaClientKnownRequestError =>
    error instanceof Prisma.PrismaClientKnownRequestError;

const parseJobPatchBody = (body: Record<string, unknown>): ModerationService.UpdateJobInput | null => {
    const updates: ModerationService.UpdateJobInput = {};

    if ('title' in body) {
        if (typeof body.title !== 'string' || !body.title.trim()) return null;
        updates.title = body.title;
    }

    if ('description' in body) {
        if (typeof body.description !== 'string' || !body.description.trim()) return null;
        updates.description = body.description;
    }

    if ('description_preview' in body) {
        if (body.description_preview !== null && typeof body.description_preview !== 'string') return null;
        updates.description_preview = body.description_preview;
    }

    if ('company_name' in body) {
        if (typeof body.company_name !== 'string' || !body.company_name.trim()) return null;
        updates.company_name = body.company_name;
    }

    if ('location' in body) {
        if (typeof body.location !== 'string' || !body.location.trim()) return null;
        updates.location = body.location;
    }

    if ('contract_type' in body) {
        if (body.contract_type !== null && typeof body.contract_type !== 'string') return null;
        updates.contract_type = body.contract_type;
    }

    if ('status' in body) {
        if (typeof body.status !== 'string' || !body.status.trim()) return null;
        updates.status = body.status;
    }

    if ('original_url' in body) {
        if (body.original_url !== null && typeof body.original_url !== 'string') return null;
        updates.original_url = body.original_url;
    }

    if ('expires_at' in body) {
        if (body.expires_at === null) {
            updates.expires_at = null;
        } else if (typeof body.expires_at === 'string') {
            const expiresAt = new Date(body.expires_at);

            if (Number.isNaN(expiresAt.getTime())) return null;
            updates.expires_at = expiresAt;
        } else {
            return null;
        }
    }

    if (Object.keys(updates).length === 0) {
        return null;
    }

    return updates;
};

export const deleteJob = async (req: Request, res: Response) => {
    try {
        await ModerationService.deleteJob(req.params.id);
        return res.status(200).json({ message: 'Offre supprimee avec succes' });
    } catch (error) {
        if (isKnownPrismaError(error) && error.code === 'P2025') {
            return res.status(404).json({ message: 'Offre introuvable' });
        }

        return res.status(500).json({ message: "Erreur lors de la suppression de l'offre" });
    }
};

export const patchJob = async (req: Request, res: Response) => {
    if (typeof req.body !== 'object' || req.body === null || Array.isArray(req.body)) {
        return res.status(400).json({ message: 'Payload de mise a jour invalide' });
    }

    const updates = parseJobPatchBody(req.body);

    if (!updates) {
        return res.status(400).json({ message: 'Payload de mise a jour invalide' });
    }

    try {
        const updatedJob = await ModerationService.updateJob(req.params.id, updates);
        return res.status(200).json(updatedJob);
    } catch (error) {
        if (isKnownPrismaError(error) && error.code === 'P2025') {
            return res.status(404).json({ message: 'Offre introuvable' });
        }

        return res.status(500).json({ message: "Erreur lors de la mise a jour de l'offre" });
    }
};

export const banUser = async (req: Request, res: Response) => {
    const userId = Number.parseInt(req.params.id, 10);

    if (Number.isNaN(userId)) {
        return res.status(400).json({ message: 'Identifiant utilisateur invalide' });
    }

    try {
        const bannedUser = await ModerationService.banUser(userId);
        return res.status(200).json({
            message: 'Utilisateur banni avec succes',
            user: bannedUser
        });
    } catch (error) {
        if (isKnownPrismaError(error) && error.code === 'P2025') {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }

        return res.status(500).json({ message: "Erreur lors du bannissement de l'utilisateur" });
    }
};
