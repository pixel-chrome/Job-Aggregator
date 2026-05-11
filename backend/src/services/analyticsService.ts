import { prisma } from '../utils/prisma.js';

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      email: true,
      username: true,
      role: true,
      is_active: true,
      created_at: true,
      login_attempts: true,
    },
    orderBy: { created_at: 'desc' },
  });
};

export const getStats = async () => {
  const totalUsers = await prisma.user.count();
  const totalOffers = await prisma.offer.count();
  const totalSavedOffers = await prisma.savedOffer.count();
  const activeUsers = await prisma.user.count({ where: { is_active: true } });

  return {
    totalUsers,
    activeUsers,
    bannedUsers: totalUsers - activeUsers,
    totalOffers,
    totalSavedOffers,
  };
};
