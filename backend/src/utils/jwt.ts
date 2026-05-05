import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'ta_cle_secrete';

export type UserRole = 'user' | 'admin';

export interface AuthTokenPayload extends jwt.JwtPayload {
    userId: number | string;
    role: UserRole;
}

export const generateToken = (payload: Pick<AuthTokenPayload, 'userId' | 'role'>) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
};

export const verifyToken = (token: string): AuthTokenPayload => {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (typeof decoded !== 'object' || decoded === null) {
        throw new Error('Invalid token payload');
    }

    const payload = decoded as jwt.JwtPayload & { userId?: unknown; role?: unknown };

    if (
        (typeof payload.userId !== 'number' && typeof payload.userId !== 'string') ||
        (payload.role !== 'user' && payload.role !== 'admin')
    ) {
        throw new Error('Invalid token payload');
    }

    return payload as AuthTokenPayload;
};
