
import { Router } from 'express';
import { createPaymentOrder, verifyPaymentController } from '../controllers/payment.controller.js';
import verifyToken from '../middleware/auth.middleware.js';

const router = Router();

router.post('/payments/create-order', verifyToken, createPaymentOrder);

router.post('/payments/verify', verifyToken, verifyPaymentController);
export default router;
