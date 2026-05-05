import { RequestHandler } from 'express';
import { verifyToken } from '../utils/jwt.js';

export const isAdmin: RequestHandler = (req, res, next) => {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token manquant ou invalide' });
    }

    const token = authorizationHeader.slice(7).trim();

    try {
        const payload = verifyToken(token);

        if (payload.role !== 'admin') {
            return res.status(403).json({ message: 'Acces reserve aux administrateurs' });
        }

        return next();
    } catch (error) {
        return res.status(401).json({ message: error instanceof Error ? error.message : 'Token invalide' });
    }
};
