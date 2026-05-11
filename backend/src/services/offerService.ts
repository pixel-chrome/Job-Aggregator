import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getOffers = async () => {
    return await prisma.offer.findMany({
        select: {
            id: true,
            title: true,
            company_name: true,
            company_logo_url: true,
            location: true,
            salary_min: true,
            salary_max: true,
            contract_type: true
        }
    });
}