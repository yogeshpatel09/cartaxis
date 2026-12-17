
import type { Request, Response } from 'express';

import {
    createOrder,
    getUserOrders,
    getAllOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder
} from '../services/order.service.js';

import type {
    CreateOrderInput,
    OrderStatus
} from '../types/order.types.js';

const getUserId = (req: Request) =>
    Number((req as any).user.id);


// Create Order
export const createOrderController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const addressId = Number(req.body.address_id);

        if (!Number.isInteger(addressId) || addressId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Valid address_id is required'
            });
        }

        const order = await createOrder(userId, {
            ...req.body,
            address_id: addressId
        } as CreateOrderInput);

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            data: order
        });

    } catch (error) {
        console.error(error);

        const message = error instanceof Error
            ? error.message
            : 'Failed to create order';

        return res.status(400).json({
            success: false,
            message
        });
    }
};


// Get User Orders
export const getUserOrdersController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const orders = await getUserOrders(userId);

        return res.status(200).json({
            success: true,
            message: 'Orders fetched successfully',
            data: orders
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch orders'
        });
    }
};


// Get All Orders - Admin
export const getAllOrdersController = async (
    req: Request,
    res: Response
) => {
    try {
        const orders = await getAllOrders();

        return res.status(200).json({
            success: true,
            message: 'All orders fetched successfully',
            data: orders
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch orders'
        });
    }
};


// Get Order By ID
export const getOrderByIdController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const orderId = Number(req.params.id);

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID'
            });
        }

        const order = await getOrderById(orderId, userId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Order fetched successfully',
            data: order
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch order'
        });
    }
};


// Update Order Status - Admin
export const updateOrderStatusController = async (
    req: Request,
    res: Response
) => {
    try {
        const orderId = Number(req.params.id);
        const { order_status } = req.body;

        const allowedStatuses: OrderStatus[] = [
            'pending',
            'confirmed',
            'processing',
            'packed',
            'shipped',
            'out_for_delivery',
            'delivered',
            'cancelled',
            'returned'
        ];

        if (
            !Number.isInteger(orderId) ||
            orderId <= 0 ||
            !allowedStatuses.includes(order_status)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID or order status'
            });
        }

        const updated = await updateOrderStatus(
            orderId,
            order_status
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Order status updated successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update order status'
        });
    }
};


// Cancel Order - User
export const cancelOrderController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const orderId = Number(req.params.id);

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID'
            });
        }

        const cancelled = await cancelOrder(userId, orderId);

        if (!cancelled) {
            return res.status(400).json({
                success: false,
                message: 'Order cannot be cancelled or order not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Order cancelled successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to cancel order'
        });
    }
};
