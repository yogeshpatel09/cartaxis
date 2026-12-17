
import { Router, type Request, type Response, type NextFunction } from 'express';

import verifyToken from '../middleware/auth.middleware.js';

import {
    createOrderController,
    getUserOrdersController,
    getAllOrdersController,
    getOrderByIdController,
    updateOrderStatusController,
    cancelOrderController
} from '../controllers/order.controller.js';

const router = Router();

// Admin authorization
const adminOnly = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const role = (req as any).user?.role;

    if (role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Admin access required'
        });
    }

    next();
};


// User Routes
router.post('/orders', verifyToken, createOrderController);

router.get('/orders', verifyToken, getUserOrdersController);

router.get('/orders/:id', verifyToken, getOrderByIdController);

router.delete('/orders/:id', verifyToken, cancelOrderController);


// Admin Routes
router.get(
    '/admin/orders',
    verifyToken,
    adminOnly,
    getAllOrdersController
);

router.patch(
    '/admin/orders/:id/status',
    verifyToken,
    adminOnly,
    updateOrderStatusController
);

export default router;
