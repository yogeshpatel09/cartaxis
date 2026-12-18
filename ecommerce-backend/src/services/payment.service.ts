
import pool from '../config/DB.js';
import razorpay from '../config/razorpay.js';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import { VerifyPaymentInput } from '../types/payment.types.js';
import crypto from 'node:crypto';

export const createPayment = async (
  orderId: number,
  userId: number
) => {
  const [orders] = await pool.query<RowDataPacket[]>(
    `SELECT id, grand_total, payment_status
     FROM orders
     WHERE id = ? AND user_id = ?`,
    [orderId, userId]
  );

  if (!orders.length) {
    throw new Error('Order not found');
  }

  const order = orders[0];

  if (order.payment_status === 'paid') {
    throw new Error('Order is already paid');
  }

  const amount = Math.round(Number(order.grand_total) * 100);

  const razorpayOrder = await razorpay.orders.create({
    amount,
    currency: 'INR',
    receipt: `order_${orderId}_${Date.now()}`
  });

  await pool.query<ResultSetHeader>(
    `INSERT INTO payments
     (order_id, razorpay_order_id, amount, currency, payment_status)
     VALUES (?, ?, ?, 'INR', 'created')`,
    [orderId, razorpayOrder.id, amount]
  );

  return {
    razorpay_order_id: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    key_id: process.env.RAZORPAY_KEY_ID
  };
};
export const verifyPayment = async (
  data: VerifyPaymentInput,
  userId: number
) => {
  // 1. Find payment and verify ownership
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT
       p.id,
       p.order_id,
       p.amount,
       p.payment_status,
       o.user_id,
       o.grand_total
     FROM payments p
     JOIN orders o ON o.id = p.order_id
     WHERE p.razorpay_order_id = ?
       AND o.user_id = ?`,
    [data.razorpay_order_id, userId]
  );

  if (!rows.length) {
    throw new Error('Payment record not found');
  }

  const payment = rows[0];

  if (payment.payment_status === 'captured') {
    throw new Error('Payment already verified');
  }

  // 2. Verify Razorpay signature
  const body =
    `${data.razorpay_order_id}|${data.razorpay_payment_id}`;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest('hex');

  if (!/^[a-f0-9]{64}$/i.test(data.razorpay_signature)) {
    throw new Error('Invalid payment signature');
  }

  const received = Buffer.from(data.razorpay_signature, 'hex');
  const expected = Buffer.from(expectedSignature, 'hex');

  if (!crypto.timingSafeEqual(received, expected)) {
    throw new Error('Invalid payment signature');
  }

  // 3. Fetch actual payment status from Razorpay
  const razorpayPayment = await razorpay.payments.fetch(
    data.razorpay_payment_id
  );

  if (
    razorpayPayment.order_id !== data.razorpay_order_id ||
    Number(razorpayPayment.amount) !== Number(payment.amount) ||
    Number(payment.amount) !==
      Math.round(Number(payment.grand_total) * 100) ||
    razorpayPayment.currency !== 'INR'
  ) {
    throw new Error('Payment details do not match');
  }

  // 4. Update database according to actual status
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [lockedRows] = await connection.query<RowDataPacket[]>(
      `SELECT payment_status
       FROM payments
       WHERE id = ?
       FOR UPDATE`,
      [payment.id]
    );

    if (
      !lockedRows.length ||
      lockedRows[0].payment_status === 'captured'
    ) {
      throw new Error('Payment already processed');
    }

    const status = razorpayPayment.status;

    if (status === 'captured') {
      await connection.query(
        `UPDATE payments
         SET razorpay_payment_id = ?,
             payment_status = 'captured',
             payment_method = ?
         WHERE id = ?`,
        [
          data.razorpay_payment_id,
          razorpayPayment.method,
          payment.id
        ]
      );

      await connection.query(
        `UPDATE orders
         SET payment_status = 'paid',
             order_status = 'confirmed'
         WHERE id = ?`,
        [payment.order_id]
      );
    } else if (status === 'authorized') {
      await connection.query(
        `UPDATE payments
         SET razorpay_payment_id = ?,
             payment_status = 'authorized',
             payment_method = ?
         WHERE id = ?`,
        [
          data.razorpay_payment_id,
          razorpayPayment.method,
          payment.id
        ]
      );
    } else if (status === 'failed') {
      await connection.query(
        `UPDATE payments
         SET razorpay_payment_id = ?,
             payment_status = 'failed',
             payment_method = ?
         WHERE id = ?`,
        [
          data.razorpay_payment_id,
          razorpayPayment.method,
          payment.id
        ]
      );

      await connection.query(
        `UPDATE orders
         SET payment_status = 'failed'
         WHERE id = ?`,
        [payment.order_id]
      );
    } else {
      throw new Error(`Payment is not completed. Status: ${status}`);
    }

    await connection.commit();

    return {
      message: 'Payment status checked successfully',
      payment_status: status,
      order_status: status === 'captured' ? 'confirmed' : 'pending'
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};