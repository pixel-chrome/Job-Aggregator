import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';
import { generateToken } from '../utils/jwt.js';

const prisma = new PrismaClient();

export const authenticate = async (email: string, password_plain: string) => {
    const user = await prisma.users.findUnique({ where: { email } });

    if (!user) throw new Error("Identifiants incorrects");

    const isPasswordValid = await argon2.verify(user.password_hash, password_plain);
    if (!isPasswordValid) throw new Error("Identifiants incorrects");

    const token = generateToken({ userId: user.id, role: user.role });

    return { token, user: { email: user.email, role: user.role } };
};