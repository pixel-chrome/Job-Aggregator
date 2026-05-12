import { Request, Response } from 'express';
import { prisma } from '../utils/prisma.js';

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        is_active: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(users);
  } catch {
    const normalizedUsers = users.map((user) => ({
      ...user,
      created_at: user.createdAt,
      updated_at: user.updatedAt,
    }));

    return res.status(200).json(normalizedUsers);
  } catch {
    return res.status(500).json({ message: 'Erreur lors de la récupération des utilisateurs' });
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const userCount = await prisma.user.count();
    const offerCount = await prisma.offer.count();
    const activeUsers = await prisma.user.count({
      where: { is_active: true },
    });

    return res.status(200).json({
      users: userCount,
      offers: offerCount,
      activeUsers,
    });
  } catch {
    return res.status(500).json({ message: 'Erreur lors de la récupération des statistiques' });
  }
};
