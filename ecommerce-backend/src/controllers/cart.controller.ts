
import type { Request, Response } from 'express';
import {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from '../services/cart.service.js';

// Get logged-in user ID from JWT middleware
const getUserId = (req: Request) => {
    return Number((req as any).user.id);
};

// Add To Cart
export const addToCartController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const { product_id, quantity } = req.body;

        const cart = await addToCart(userId, {
            product_id: Number(product_id),
            quantity: Number(quantity ?? 1)
        });

        return res.status(201).json({
            success: true,
            message: 'Product added to cart',
            data: cart
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to add product to cart'
        });
    }
};

// Get Cart
export const getCartController = async (
    req: Request,
    res: Response
) => {
    try {
        const cart = await getCart(getUserId(req));

        return res.status(200).json({
            success: true,
            data: cart
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to get cart'
        });
    }
};

// Update Cart Item
export const updateCartItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const updated = await updateCartItem(
            getUserId(req),
            Number(req.params.id),
            { quantity: Number(req.body.quantity) }
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cart quantity updated'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to update cart'
        });
    }
};

// Remove Cart Item
export const removeCartItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const removed = await removeCartItem(
            getUserId(req),
            Number(req.params.id)
        );

        if (!removed) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cart item removed'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to remove cart item'
        });
    }
};

// Clear Cart
export const clearCartController = async (
    req: Request,
    res: Response
) => {
    try {
        await clearCart(getUserId(req));

        return res.status(200).json({
            success: true,
            message: 'Cart cleared successfully'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Failed to clear cart'
        });
    }
};
