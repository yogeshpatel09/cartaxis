import { Router } from 'express';

import verifyToken from '../middleware/auth.middleware.js';
import upload from '../middleware/upload.middleware.js';

import {
    createProductController,
    getProductsController,
    getProductByIdController,
    updateProductController,
    softDeleteProductController,
    hardDeleteProductController
} from '../controllers/product.controller.js';

const router = Router();

// Create Product - Multiple Images
router.post(
    '/products',
    verifyToken,
    upload.array('images', 10),
    createProductController
);

// Get All Products
router.get(
    '/products',
    getProductsController
);

// Get Product By ID
router.get(
    '/products/:id',
    getProductByIdController
);

// Update Product
router.put(
    '/products/:id',
    verifyToken,
    upload.array('images', 10),
    updateProductController
);

// Soft Delete Product
router.delete(
    '/products/:id',
    verifyToken,
    softDeleteProductController
);

// Hard Delete Product
router.delete(
    '/products/:id/hard',
    verifyToken,
    hardDeleteProductController
);

export default router;