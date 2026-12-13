
import type { Request, Response } from 'express';
import pool from '../config/DB.js';
import { createUser } from '../services/auth.service.js';
import { generateToken } from '../utils/jwt.js';
import bcrypt from 'bcrypt';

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

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/'
        });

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

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/'
        });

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
    return res.status(200).json({
        success: true,
        data: req.user
    });
};

export const logOut = async (_req: Request, res: Response) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logout successfully'
    });
};
