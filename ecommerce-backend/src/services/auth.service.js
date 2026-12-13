import bcrypt from 'bcrypt';
import pool from '../config/db.js';

export const createUser = async ({ name, email, mobile, password }) => {

    // Check existing user
    const [existingUsers] = await pool.execute(
        'SELECT id FROM users WHERE email = ? OR mobile = ?',
        [email, mobile]
    );

    if (existingUsers.length > 0) {
        const error = new Error('Email or mobile already registered');
        error.code = 'USER_ALREADY_EXISTS';
        throw error;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Insert user
    const [result] = await pool.execute(
        `INSERT INTO users (name, email, mobile, password)
         VALUES (?, ?, ?, ?)`,
        [name, email, mobile, passwordHash]
    );

    // Return safe user data
    return {
        id: result.insertId,
        name,
        email,
        mobile,
        role: 'customer'
    };
};
