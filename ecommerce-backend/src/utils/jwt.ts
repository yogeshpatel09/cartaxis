import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';

export interface TokenPayload {
    id: number;
    email: string;
    role: string;
}

export const generateToken = (id: number, email: string, role: string): string => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign({ id, email, role }, secret, {
        expiresIn: (process.env.JWT_EXPIRES_IN || '15m') as SignOptions['expiresIn']
    });
};
