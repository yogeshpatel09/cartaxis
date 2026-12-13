import bcrypt from 'bcrypt';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '../config/DB.js';

export interface CreateUserInput {
    name: string;
    email: string;
    mobile: string;
    password: string;
}

export interface SafeUser {
    id: number;
    name: string;
    email: string;
    mobile: string;
    role: 'customer';
}

export const createUser = async ({ name, email, mobile, password }: CreateUserInput): Promise<SafeUser> => {
    const [existingUsers] = await pool.execute<RowDataPacket[]>(
        'SELECT id FROM users WHERE email = ? OR mobile = ?',
        [email, mobile]
    );

    if (existingUsers.length > 0) {
        const error = new Error('Email or mobile already registered') as Error & { code: string };
        error.code = 'USER_ALREADY_EXISTS';
        throw error;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO users (name, email, mobile, password) VALUES (?, ?, ?, ?)',
        [name, email, mobile, passwordHash]
    );

    return { id: result.insertId, name, email, mobile, role: 'customer' };
};
