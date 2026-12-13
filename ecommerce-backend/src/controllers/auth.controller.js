import pool from '../config/db.js';
import verifyToken from '../middleware/auth.middleware.js';
import { createUser } from '../services/auth.service.js';
import { generateToken } from '../utils/jwt.js';
import bcrypt from 'bcrypt'
export const signup = async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const user = await createUser({
            name,
            email,
            mobile,
            password
        });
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

    } catch (error) {
        if (error.code === 'USER_ALREADY_EXISTS') {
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

export const login = async (req, res) => {
    try {
        const { email, mobile, password } = req.body;
        const [result] = await pool.execute(
            `SELECT * FROM users 
            WHERE email = ?`,
            [email]
        );

        const user = result[0];

        if (result.length === 0) {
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
            message: 'user login successfully',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

export const getMe = async (req, res) => {
    const user = req.user;
    console.log(user)

    return res.status(200).json({
        success: true,
        data: user
    });
};

export const logOut = async (req, res) => {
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
}