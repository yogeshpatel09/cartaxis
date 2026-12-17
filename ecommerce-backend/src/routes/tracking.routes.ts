
import { Router } from 'express';
import {
  addTracking,
  getOrderTracking,
  getAdminTracking,
  removeTracking
} from '../controllers/tracking.controller.js';
import verifyToken from '../middleware/auth.middleware.js';

const router = Router();

const adminOnly = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

router.post('/admin/orders/:id/tracking', verifyToken, adminOnly, addTracking);
router.get('/orders/:id/tracking', verifyToken, getOrderTracking);
router.get('/admin/orders/:id/tracking', verifyToken, adminOnly, getAdminTracking);
router.delete('/admin/orders/:id/tracking/:trackingId', verifyToken, adminOnly, removeTracking);

export default router;
