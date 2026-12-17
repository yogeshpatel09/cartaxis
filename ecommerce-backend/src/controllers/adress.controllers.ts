
import type { Request, Response } from 'express';

import {
    createAddress,
    getAddresses,
    getAddressById,
    updateAddress,
    deleteAddress,
    setDefaultAddress
} from '../services/address.service.js';

import type {
    CreateAddressInput,
    UpdateAddressInput
} from '../types/address.types.js';

const getUserId = (req: Request) => Number((req as any).user.id);


// Create Address
export const createAddressController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);

        const address = await createAddress(
            userId,
            req.body as CreateAddressInput
        );

        return res.status(201).json({
            success: true,
            message: 'Address created successfully',
            data: address
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to create address'
        });
    }
};


// Get All Addresses
export const getAddressesController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);

        const addresses = await getAddresses(userId);

        return res.status(200).json({
            success: true,
            message: 'Addresses fetched successfully',
            data: addresses
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch addresses'
        });
    }
};


// Get Address By ID
export const getAddressByIdController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const addressId = Number(req.params.id);

        const address = await getAddressById(userId, addressId);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Address fetched successfully',
            data: address
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch address'
        });
    }
};


// Update Address
export const updateAddressController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const addressId = Number(req.params.id);

        const updated = await updateAddress(
            userId,
            addressId,
            req.body as UpdateAddressInput
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Address not found or no changes made'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Address updated successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update address'
        });
    }
};


// Delete Address
export const deleteAddressController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const addressId = Number(req.params.id);

        const deleted = await deleteAddress(userId, addressId);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Address deleted successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to delete address'
        });
    }
};


// Set Default Address
export const setDefaultAddressController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = getUserId(req);
        const addressId = Number(req.params.id);

        const updated = await setDefaultAddress(userId, addressId);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Default address updated successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Failed to set default address'
        });
    }
};
