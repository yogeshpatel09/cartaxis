
import pool from '../config/DB.js';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { AddToCartInput, UpdateCartInput } from '../types/cart.types.js';

// Get or Create Cart
export const getOrCreateCart = async (userId: number) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM carts WHERE user_id = ?',
        [userId]
    );

    if (rows.length > 0) {
        return rows[0];
    }

    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO carts (user_id) VALUES (?)',
        [userId]
    );

    return {
        id: result.insertId,
        user_id: userId
    };
};

// Add Product To Cart
export const addToCart = async (
    userId: number,
    data: AddToCartInput
) => {
    const cart = await getOrCreateCart(userId);

    const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO cart_items (cart_id, product_id, quantity)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE
         quantity = quantity + VALUES(quantity)`,
        [cart.id, data.product_id, data.quantity]
    );

    return {
        cart_id: cart.id,
        product_id: data.product_id,
        quantity: data.quantity
    };
};

export const getCart = async (userId: number) => {
    const cart = await getOrCreateCart(userId);

    const [items] = await pool.execute<RowDataPacket[]>(
        `SELECT
            ci.id,
            ci.product_id,
            p.name,
            p.slug,
            p.price,
            ci.quantity,
            (p.price * ci.quantity) AS subtotal,
            (
                SELECT pi.image_url
                FROM product_images pi
                WHERE pi.product_id = p.id
                ORDER BY pi.is_primary DESC, pi.sort_order ASC
                LIMIT 1
            ) AS image_url
         FROM cart_items ci
         JOIN products p ON ci.product_id = p.id
         WHERE ci.cart_id = ?
         ORDER BY ci.created_at DESC`,
        [cart.id]
    );

    const total = items.reduce(
        (sum, item) => sum + Number(item.subtotal),
        0
    );

    return {
        cart_id: cart.id,
        items,
        total
    };
};
export const updateCartItem = async (
    userId: number,
    itemId: number,
    data: UpdateCartInput
) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE cart_items ci
         JOIN carts c ON ci.cart_id = c.id
         SET ci.quantity = ?
         WHERE ci.id = ? AND c.user_id = ?`,
        [data.quantity, itemId, userId]
    );

    return result.affectedRows > 0;
};


// Remove Cart Item
export const removeCartItem = async (
    userId: number,
    itemId: number
) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `DELETE ci FROM cart_items ci
         JOIN carts c ON ci.cart_id = c.id
         WHERE ci.id = ? AND c.user_id = ?`,
        [itemId, userId]
    );

    return result.affectedRows > 0;
};

export const clearCart = async (userId: number) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `DELETE ci FROM cart_items ci
         JOIN carts c ON ci.cart_id = c.id
         WHERE c.user_id = ?`,
        [userId]
    );

    return result.affectedRows;
};
