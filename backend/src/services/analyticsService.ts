import { prisma } from '../utils/prisma.js';

export const getAllUsers = async () => {
  return prisma.users.findMany({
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
  const totalUsers = await prisma.users.count();
  const totalOffers = await prisma.offers.count();
  const totalSavedOffers = await prisma.saved_offers.count();
  const activeUsers = await prisma.users.count({ where: { is_active: true } });

  return {
    totalUsers,
    activeUsers,
    bannedUsers: totalUsers - activeUsers,
    totalOffers,
    totalSavedOffers,
  };
};
