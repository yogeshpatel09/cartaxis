import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.cookies?.token as string | undefined;
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        console.error('JWT_SECRET is not configured');
        res.status(500).json({
            success: false,
            message: 'Authentication is not configured',
        });
        return;
    }

    if (!token) {
        res.status(401).json({
            success: false,
            code: 'AUTHENTICATION_REQUIRED',
            message: 'Authentication required',
        });
        return;
    }

    try {
        const payload = jwt.verify(token, secret, {
            algorithms: ['HS256'],
        });

        if (
            typeof payload === 'string' ||
            !Number.isInteger(Number(payload.id)) ||
            Number(payload.id) <= 0 ||
            typeof payload.email !== 'string' ||
            typeof payload.role !== 'string'
        ) {
            res.status(401).json({
                success: false,
                code: 'INVALID_TOKEN',
                message: 'Invalid authentication token',
            });
            return;
        }

        req.user = payload;
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({
                success: false,
                code: 'TOKEN_EXPIRED',
                message: 'Your session has expired. Please sign in again.',
            });
            return;
        }

        if (error instanceof jwt.JsonWebTokenError) {
            res.status(401).json({
                success: false,
                code: 'INVALID_TOKEN',
                message: 'Invalid authentication token',
            });
            return;
        }

        console.error('Unable to verify authentication token:', error);
        res.status(500).json({
            success: false,
            message: 'Unable to verify authentication',
        });
    }
};

export default verifyToken;
