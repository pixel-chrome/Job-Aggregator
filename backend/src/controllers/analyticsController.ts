import { Request, Response } from 'express';
import { prisma } from '../utils/prisma.js';

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.users.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        is_active: true,
        created_at: true,
        updated_at: true,
      },
      orderBy: { created_at: 'desc' },
    });

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors de la récupération des utilisateurs' });
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const userCount = await prisma.users.count();
    const offerCount = await prisma.offers.count();
    const activeUsers = await prisma.users.count({
      where: { is_active: true },
    });

    return res.status(200).json({
      users: userCount,
      offers: offerCount,
      activeUsers,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors de la récupération des statistiques' });
  }
};
