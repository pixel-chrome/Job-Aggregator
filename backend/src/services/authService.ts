import argon2 from 'argon2';
import { generateToken, type UserRole } from '../utils/jwt.js';
import { prisma } from '../utils/prisma.js';

const assertValidRole = (role: string): UserRole => {
    if (role === 'user' || role === 'admin') {
        return role;
    }

    throw new Error('Role utilisateur invalide');
};

export const authenticate = async (email: string, password_plain: string) => {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) throw new Error("Identifiants incorrects");
    if (!user.is_active) throw new Error('Ce compte a ete banni. Contactez un administrateur.');

    const isPasswordValid = await argon2.verify(user.password_hash, password_plain);
    if (!isPasswordValid) throw new Error("Identifiants incorrects");

    const role = assertValidRole(user.role);
    const token = generateToken({ userId: user.id, role });

    return { token, user: { email: user.email, role } };
};

export const register = async (email: string, password_plain: string) => {
    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) throw new Error("Cet email est déjà utilisé");

    const password_hash = await argon2.hash(password_plain);
    const baseUsername = email.split('@')[0];

    let username = baseUsername;
    const existing = await prisma.user.findUnique({ where: { username } });
    if (existing) {
        username = `${baseUsername}_${Math.random().toString(36).slice(2, 6)}`;
    }
    const newUser = await prisma.user.create({
        data: {
            email,
            password_hash,
            username,
            role: 'user'
        }
    });

    const role = assertValidRole(newUser.role);
    const token = generateToken({ userId: newUser.id, role });

    return { token, user: { email: newUser.email, role } };
};

