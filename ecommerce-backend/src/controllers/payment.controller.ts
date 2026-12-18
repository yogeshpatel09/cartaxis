
import type { Request, Response } from 'express';
import { createPayment, verifyPayment } from '../services/payment.service.js';

export const createPaymentOrder = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = Number((req as any).user.id);
    const orderId = Number(req.body.order_id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({
        message: 'Valid order_id is required'
      });
    }

    const result = await createPayment(orderId, userId);

    return res.status(201).json({
      message: 'Razorpay order created successfully',
      data: result
    });
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error
        ? error.message
        : 'Payment order creation failed'
    });
  }
};
export const verifyPaymentController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = Number((req as any).user.id);

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        message: 'All payment fields are required'
      });
    }

    const result = await verifyPayment(
      {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      },
      userId
    );

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error
        ? error.message
        : 'Payment verification failed'
    });
  }
};