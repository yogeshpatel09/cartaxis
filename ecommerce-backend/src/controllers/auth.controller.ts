
import type { Request, Response } from 'express';
import pool from '../config/DB.js';
import { createUser } from '../services/auth.service.js';
import { generateToken } from '../utils/jwt.js';
import {
    getAuthCookieClearOptions,
    getAuthCookieOptions,
} from '../utils/auth-cookie.js';
import bcrypt from 'bcrypt';
import type { RowDataPacket } from 'mysql2';

interface LoginRequestBody {
    email: string;
    password: string;
}

interface SignupRequestBody {
    name: string;
    email: string;
    mobile: string;
    password: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    mobile: string;
    password: string;
    role: string;
}

export const signup = async (
    req: Request<{}, {}, SignupRequestBody>,
    res: Response
) => {
    try {
        const { name, email, mobile, password } = req.body;

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const user = await createUser({ name, email, mobile, password });
        const token = generateToken(user.id, user.email, user.role);

        res.cookie('token', token, getAuthCookieOptions());

        return res.status(201).json({
            success: true,
            message: 'Account created successfully',
            data: user
        });
    } catch (error: unknown) {
        if (
            error instanceof Error &&
            'code' in error &&
            error.code === 'USER_ALREADY_EXISTS'
        ) {
            return res.status(409).json({
                success: false,
                message: error.message
            });
        }

        console.error('Signup error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export const login = async (
    req: Request<{}, {}, LoginRequestBody>,
    res: Response
) => {
    try {
        const { email, password } = req.body;

        const [result] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        const users = result as User[];
        const user = users[0];

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const token = generateToken(user.id, user.email, user.role);

        res.cookie('token', token, getAuthCookieOptions());

        return res.status(200).json({
            success: true,
            message: 'User login successfully',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role
            }
        });
    } catch (error: unknown) {
        console.error('Login error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export const getMe = async (req: Request, res: Response) => {
    try {
        const userId =
            typeof req.user === 'object' && req.user !== null
                ? Number(req.user.id)
                : Number.NaN;

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token',
            });
        }

        const [users] = await pool.execute<RowDataPacket[]>(
            `SELECT id, name, email, mobile, role
             FROM users
             WHERE id = ?`,
            [userId],
        );
        const user = users[0];

        if (!user) {
            res.clearCookie('token', getAuthCookieClearOptions());
            return res.status(401).json({
                success: false,
                message: 'Account no longer exists',
            });
        }

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        console.error('Get current user error:', error);
        return res.status(500).json({
            success: false,
            message: 'Unable to load the authenticated user',
        });
    }
};

export const logOut = async (_req: Request, res: Response) => {
    res.clearCookie('token', getAuthCookieClearOptions());

    return res.status(200).json({
        success: true,
        message: 'Logout successfully'
    });
};
