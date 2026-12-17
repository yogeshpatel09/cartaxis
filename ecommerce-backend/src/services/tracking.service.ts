
import pool from '../config/DB.js';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import type { CreateTrackingInput } from '../types/tracking.types.js';

export const createTracking = async (
  orderId: number,
  data: CreateTrackingInput
) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [orders] = await connection.query<RowDataPacket[]>(
      'SELECT id FROM orders WHERE id = ? FOR UPDATE',
      [orderId]
    );

    if (!orders.length) {
      throw new Error('Order not found');
    }

    await connection.query(
      `INSERT INTO order_tracking
       (order_id, order_status, description, location)
       VALUES (?, ?, ?, ?)`,
      [
        orderId,
        data.order_status,
        data.description ?? null,
        data.location ?? null
      ]
    );

    await connection.query(
      'UPDATE orders SET order_status = ? WHERE id = ?',
      [data.order_status, orderId]
    );

    await connection.commit();

    return { message: 'Tracking updated successfully' };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export const getTracking = async (orderId: number) => {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT id, order_id, order_status, description, location, created_at
     FROM order_tracking
     WHERE order_id = ?
     ORDER BY created_at ASC, id ASC`,
    [orderId]
  );

  return rows;
};

export const deleteTracking = async (
  orderId: number,
  trackingId: number
) => {
  const [result] = await pool.query<ResultSetHeader>(
    `DELETE FROM order_tracking
     WHERE id = ? AND order_id = ?`,
    [trackingId, orderId]
  );

  return result.affectedRows > 0;
};
