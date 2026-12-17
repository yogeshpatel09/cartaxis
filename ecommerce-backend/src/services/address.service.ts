
import pool from '../config/DB.js';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';

import type {
    CreateAddressInput,
    UpdateAddressInput
} from '../types/address.types.js';

// Create Address
export const createAddress = async (
    userId: number,
    data: CreateAddressInput
) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [rows] = await connection.execute<RowDataPacket[]>(
            'SELECT COUNT(*) AS total FROM addresses WHERE user_id = ?',
            [userId]
        );

        const isDefault = data.is_default === true || Number(rows[0].total) === 0;

        if (isDefault) {
            await connection.execute(
                'UPDATE addresses SET is_default = FALSE WHERE user_id = ?',
                [userId]
            );
        }

        const [result] = await connection.execute<ResultSetHeader>(
            `INSERT INTO addresses (
                user_id,
                full_name,
                mobile,
                address_line1,
                address_line2,
                landmark,
                city,
                state,
                pincode,
                country,
                address_type,
                is_default
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                userId,
                data.full_name,
                data.mobile,
                data.address_line1,
                data.address_line2 ?? null,
                data.landmark ?? null,
                data.city,
                data.state,
                data.pincode,
                data.country ?? 'India',
                data.address_type ?? 'home',
                isDefault
            ]
        );

        await connection.commit();

        return {
            id: result.insertId,
            user_id: userId,
            ...data,
            country: data.country ?? 'India',
            address_type: data.address_type ?? 'home',
            is_default: isDefault
        };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};


// Get All Addresses
export const getAddresses = async (userId: number) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT * FROM addresses
         WHERE user_id = ?
         ORDER BY is_default DESC, created_at DESC`,
        [userId]
    );

    return rows;
};


// Get Address By ID
export const getAddressById = async (
    userId: number,
    addressId: number
) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT * FROM addresses
         WHERE id = ? AND user_id = ?`,
        [addressId, userId]
    );

    return rows.length > 0 ? rows[0] : null;
};


// Update Address
export const updateAddress = async (
    userId: number,
    addressId: number,
    data: UpdateAddressInput
) => {
    const allowedFields: (keyof UpdateAddressInput)[] = [
        'full_name',
        'mobile',
        'address_line1',
        'address_line2',
        'landmark',
        'city',
        'state',
        'pincode',
        'country',
        'address_type'
    ];

    const fields = Object.keys(data).filter(
        (key) => allowedFields.includes(key as keyof UpdateAddressInput)
    );

    if (fields.length === 0) {
        return false;
    }

    const values = fields.map(
        (field) => data[field as keyof UpdateAddressInput] ?? null
    );

    const setClause = fields
        .map((field) => `${field} = ?`)
        .join(', ');

    const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE addresses
         SET ${setClause}
         WHERE id = ? AND user_id = ?`,
        [...values, addressId, userId]
    );

    return result.affectedRows > 0;
};


// Delete Address
export const deleteAddress = async (
    userId: number,
    addressId: number
) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `DELETE FROM addresses
         WHERE id = ? AND user_id = ?`,
        [addressId, userId]
    );

    return result.affectedRows > 0;
};


// Set Default Address
export const setDefaultAddress = async (
    userId: number,
    addressId: number
) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [rows] = await connection.execute<RowDataPacket[]>(
            `SELECT id FROM addresses
             WHERE id = ? AND user_id = ?
             FOR UPDATE`,
            [addressId, userId]
        );

        if (rows.length === 0) {
            await connection.rollback();
            return false;
        }

        await connection.execute(
            `UPDATE addresses
             SET is_default = FALSE
             WHERE user_id = ?`,
            [userId]
        );

        await connection.execute(
            `UPDATE addresses
             SET is_default = TRUE
             WHERE id = ? AND user_id = ?`,
            [addressId, userId]
        );

        await connection.commit();

        return true;

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};
