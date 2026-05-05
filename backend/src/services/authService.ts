import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';
import { generateToken } from '../utils/jwt.js';

let prismaClient: PrismaClient | null = null;

const getPrisma = () => {
    if (prismaClient) return prismaClient;

    const databaseUrl = process.env.DATABASE_URL;
    const normalizedDatabaseUrl = databaseUrl?.startsWith('file:./prisma/')
        ? `file:./${databaseUrl.slice('file:./prisma/'.length)}`
        : databaseUrl;

    prismaClient = normalizedDatabaseUrl
        ? new PrismaClient({ datasources: { db: { url: normalizedDatabaseUrl } } })
        : new PrismaClient();

    return prismaClient;
};

export const authenticate = async (email: string, password_plain: string) => {
    const user = await getPrisma().user.findUnique({ where: { email } });

    if (!user) throw new Error("Identifiants incorrects");

    const isPasswordValid = await argon2.verify(user.password_hash, password_plain);
    if (!isPasswordValid) throw new Error("Identifiants incorrects");

    const token = generateToken({ userId: user.id, role: user.role });

    return { token, user: { email: user.email, role: user.role } };
};

export const register = async (email: string, password_plain: string) => {
    const existingUser = await getPrisma().user.findUnique({ where: { email } });

    if (existingUser) throw new Error("Cet email est déjà utilisé");

    const password_hash = await argon2.hash(password_plain);
    const username = email.split('@')[0];

    const newUser = await getPrisma().user.create({
        data: {
            email,
            password_hash,
            username,
            role: 'user'
        }
    });

    const token = generateToken({ userId: newUser.id, role: newUser.role });

    return { token, user: { email: newUser.email, role: newUser.role } };
};
