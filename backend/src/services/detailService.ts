import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const detailSelect = {
    id: true,
    title: true,
    company_name: true,
    company_logo_url: true,
    company_website_url: true,
    description: true,
    raw_description: true,
    location: true,
    contract_type: true,
    contract_types: {
        select: { contract_type: true },
    },
    salary_min: true,
    salary_max: true,
    salary_currency: true,
    salary_recurrence: true,
    skills: {
        select: { skill_name: true },
    },
    published_at: true,
    original_url: true,
};

const normalizeDetail = (offer: {
    id: string;
    title: string;
    company_name: string;
    company_logo_url: string | null;
    company_website_url: string | null;
    description: string;
    raw_description: string | null;
    location: string;
    contract_type: string | null;
    contract_types: { contract_type: string }[];
    salary_min: number | null;
    salary_max: number | null;
    salary_currency: string | null;
    salary_recurrence: string | null;
    skills: { skill_name: string }[];
    published_at: Date;
    original_url: string | null;
}) => ({
    ...offer,
    contract_types: offer.contract_types.map((item) => item.contract_type),
    skills: offer.skills.map((item) => item.skill_name),
});

export const getDetails = async () => {
    const offers = await prisma.offer.findMany({
        select: detailSelect,
    });
    return offers.map(normalizeDetail);
};

export const getDetailById = async (id: string) => {
    const offer = await prisma.offer.findUnique({
        where: { id },
        select: detailSelect,
    });
    if (!offer) {
        return null;
    }
    return normalizeDetail(offer);
};