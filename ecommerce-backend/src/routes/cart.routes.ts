
import { Router } from 'express';
import verifyToken from '../middleware/auth.middleware.js';

import {
    addToCartController,
    getCartController,
    updateCartItemController,
    removeCartItemController,
    clearCartController
} from '../controllers/cart.controller.js';

const router = Router();

router.post('/cart', verifyToken, addToCartController);
router.get('/cart', verifyToken, getCartController);
router.put('/cart/:id', verifyToken, updateCartItemController);
router.delete('/cart/:id', verifyToken, removeCartItemController);
router.delete('/cart', verifyToken, clearCartController);

export default router;
