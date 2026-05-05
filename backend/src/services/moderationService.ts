import { prisma } from '../utils/prisma.js';

export interface UpdateJobInput {
    title?: string;
    description?: string;
    description_preview?: string | null;
    company_name?: string;
    location?: string;
    contract_type?: string | null;
    status?: string;
    original_url?: string | null;
    expires_at?: Date | null;
}

export const deleteJob = async (id: string) => {
    return prisma.offers.delete({
        where: { id }
    });
};

export const updateJob = async (id: string, updates: UpdateJobInput) => {
    return prisma.offers.update({
        where: { id },
        data: updates
    });
};

export const banUser = async (id: number) => {
    return prisma.users.update({
        where: { id },
        data: { is_active: false },
        select: {
            id: true,
            email: true,
            role: true,
            is_active: true
        }
    });
};
