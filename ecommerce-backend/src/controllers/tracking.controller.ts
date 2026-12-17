
import type { Request, Response } from 'express';
import {
  createTracking,
  getTracking,
  deleteTracking
} from '../services/tracking.service.js';

export const addTracking = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const { order_status, description, location } = req.body;

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }

    if (!order_status) {
      return res.status(400).json({ message: 'Order status is required' });
    }

    const result = await createTracking(orderId, {
      order_status,
      description,
      location
    });

    return res.status(201).json(result);
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error ? error.message : 'Tracking failed'
    });
  }
};

export const getOrderTracking = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }

    const userId = Number((req as any).user.id);

    const [orders] = await import('../config/DB.js').then(({ default: pool }) =>
      pool.query(
        'SELECT id FROM orders WHERE id = ? AND user_id = ?',
        [orderId, userId]
      )
    ) as any;

    if (!orders.length) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const tracking = await getTracking(orderId);

    return res.status(200).json({ data: tracking });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tracking' });
  }
};

export const getAdminTracking = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const tracking = await getTracking(orderId);

    return res.status(200).json({ data: tracking });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tracking' });
  }
};

export const removeTracking = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);
    const trackingId = Number(req.params.trackingId);

    const deleted = await deleteTracking(orderId, trackingId);

    if (!deleted) {
      return res.status(404).json({ message: 'Tracking record not found' });
    }

    return res.status(200).json({ message: 'Tracking deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete tracking' });
  }
};
