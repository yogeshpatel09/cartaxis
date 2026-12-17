
import pool from '../config/DB.js';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { randomBytes } from 'node:crypto';

import type {
    CreateOrderInput,
    OrderStatus
} from '../types/order.types.js';

// Create Order
export const createOrder = async (
    userId: number,
    data: CreateOrderInput
) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // Check address ownership
        const [addressRows] = await connection.execute<RowDataPacket[]>(
            `SELECT * FROM addresses
             WHERE id = ? AND user_id = ?`,
            [data.address_id, userId]
        );

        if (addressRows.length === 0) {
            throw new Error('Address not found');
        }

        const address = addressRows[0];

        // Get user's cart items and lock product rows
        const [cartItems] = await connection.execute<RowDataPacket[]>(
            `SELECT
                ci.product_id,
                ci.quantity,
                p.name,
                p.sku,
                p.price,
                p.stock_quantity
             FROM carts c
             JOIN cart_items ci ON ci.cart_id = c.id
             JOIN products p ON p.id = ci.product_id
             WHERE c.user_id = ?
             AND p.is_active = TRUE
             FOR UPDATE`,
            [userId]
        );

        if (cartItems.length === 0) {
            throw new Error('Cart is empty or has no active products');
        }

        // Check stock and calculate subtotal
        let subtotal = 0;

        for (const item of cartItems) {
            if (Number(item.quantity) > Number(item.stock_quantity)) {
                throw new Error(`Insufficient stock for ${item.name}`);
            }

            subtotal += Number(item.price) * Number(item.quantity);
        }

        const shippingFee = Number(data.shipping_fee ?? 0);

        if (!Number.isFinite(shippingFee) || shippingFee < 0) {
            throw new Error('Invalid shipping fee');
        }

        const discount = 0;
        const grandTotal = subtotal + shippingFee - discount;

        const orderNumber =
            `ORD-${Date.now()}-${randomBytes(3).toString('hex').toUpperCase()}`;

        // Create order
        const [orderResult] = await connection.execute<ResultSetHeader>(
            `INSERT INTO orders (
                order_number,
                user_id,
                address_id,
                full_name,
                mobile,
                address_line1,
                address_line2,
                landmark,
                city,
                state,
                pincode,
                country,
                subtotal,
                shipping_fee,
                discount,
                grand_total,
                payment_method,
                payment_status,
                order_status,
                notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'pending', ?)`,
            [
                orderNumber,
                userId,
                data.address_id,
                address.full_name,
                address.mobile,
                address.address_line1,
                address.address_line2,
                address.landmark,
                address.city,
                address.state,
                address.pincode,
                address.country,
                subtotal,
                shippingFee,
                discount,
                grandTotal,
                data.payment_method ?? 'razorpay',
                data.notes ?? null
            ]
        );

        const orderId = orderResult.insertId;

        // Create order items
        for (const item of cartItems) {
            const itemSubtotal =
                Number(item.price) * Number(item.quantity);

            await connection.execute<ResultSetHeader>(
                `INSERT INTO order_items (
                    order_id,
                    product_id,
                    product_name,
                    product_sku,
                    price,
                    quantity,
                    subtotal
                ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.name,
                    item.sku,
                    item.price,
                    item.quantity,
                    itemSubtotal
                ]
            );
        }

        // Clear user's cart after successful order creation
        await connection.execute(
            `DELETE ci FROM cart_items ci
             JOIN carts c ON ci.cart_id = c.id
             WHERE c.user_id = ?`,
            [userId]
        );

        await connection.commit();

        return {
            id: orderId,
            order_number: orderNumber,
            user_id: userId,
            subtotal,
            shipping_fee: shippingFee,
            discount,
            grand_total: grandTotal,
            payment_method: data.payment_method ?? 'razorpay',
            payment_status: 'pending',
            order_status: 'pending'
        };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};


// Get All Orders - User
export const getUserOrders = async (userId: number) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT * FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );

    return rows;
};


// Get All Orders - Admin
export const getAllOrders = async () => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT o.*, u.name AS customer_name, u.email AS customer_email
         FROM orders o
         JOIN users u ON o.user_id = u.id
         ORDER BY o.created_at DESC`
    );

    return rows;
};


// Get Order By ID
export const getOrderById = async (
    orderId: number,
    userId?: number
) => {
    let query = `SELECT * FROM orders WHERE id = ?`;
    const params: number[] = [orderId];

    if (userId !== undefined) {
        query += ` AND user_id = ?`;
        params.push(userId);
    }

    const [orders] = await pool.execute<RowDataPacket[]>(
        query,
        params
    );

    if (orders.length === 0) {
        return null;
    }

    const [items] = await pool.execute<RowDataPacket[]>(
        `SELECT * FROM order_items
         WHERE order_id = ?
         ORDER BY id ASC`,
        [orderId]
    );

    return {
        ...orders[0],
        items
    };
};


// Update Order Status - Admin
export const updateOrderStatus = async (
    orderId: number,
    status: OrderStatus
) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE orders
         SET order_status = ?
         WHERE id = ?`,
        [status, orderId]
    );

    return result.affectedRows > 0;
};


// Cancel Order - User
export const cancelOrder = async (
    userId: number,
    orderId: number
) => {
    const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE orders
         SET order_status = 'cancelled'
         WHERE id = ?
         AND user_id = ?
         AND order_status IN ('pending', 'confirmed')
         AND payment_status = 'pending'`,
        [orderId, userId]
    );

    return result.affectedRows > 0;
};
