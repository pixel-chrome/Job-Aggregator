import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getOffers = async () => {
    return await prisma.offer.findMany({
        select: {
            id: true,
            title: true,
            published_at: true,

            small_company: {
                select: {
                    company_name: true,
                    fallback_gallery_url: true,
                },
            },

            details: {
                select: {
                    salary_min: true,
                    salary_max: true,
                    salary_currency: true,
                },
            },

            formatted_places: {
                select: {
                    place: true,
                },
            },

            contract_types: {
                select: {
                    contract_type: true,
                },
            },
        },
    });
};