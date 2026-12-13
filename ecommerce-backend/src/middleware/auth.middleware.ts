import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const token = req.cookies.token as string | undefined;
        const secret = process.env.JWT_SECRET;

        if (!token) {
            res.status(401).json({ success: false, message: 'Unauthorized: Token missing' });
            return;
        }

        if (!secret) {
            throw new Error('JWT_SECRET is not configured');
        }

        req.user = jwt.verify(token, secret);
        next();
    } catch (error) {
        console.error('JWT Error:', error);
        res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
};

export default verifyToken;
