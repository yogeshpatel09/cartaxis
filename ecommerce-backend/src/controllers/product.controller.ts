import type { Request, Response } from 'express';
import type { CreateProductInput } from '../types/product.types.js';

import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    softDeleteProduct,
    hardDeleteProduct
} from '../services/product.service.js';

import uploadToCloudinary from '../services/cloudinary.service.js';
import cloudinary from '../config/cloudinary.js';
import { createProductImages, replaceProductImages } from '../services/product-image.service.js';

// Create Product
export const createProductController = async (
    req: Request<{}, {}, CreateProductInput>,
    res: Response
) => {
    try {
        const {
            category_id,
            name,
            slug,
            description,
            sku,
            price,
            compare_at_price,
            stock_quantity,
            is_active
        } = req.body;

        if (!category_id || !name || !slug || price === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Category, name, slug and price are required'
            });
        }

        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'At least one product image is required'
            });
        }

        const uploadedImages = await Promise.all(
            req.files.map(file =>
                uploadToCloudinary(file.buffer, 'ecommerce/products')
            )
        );

        const product = await createProduct({
            category_id: Number(category_id),
            name,
            slug,
            description,
            sku,
            price: Number(price),
            compare_at_price: compare_at_price
                ? Number(compare_at_price)
                : undefined,
            stock_quantity: stock_quantity
                ? Number(stock_quantity)
                : 0,
            is_active: is_active === undefined
                ? true
                : is_active === true || is_active === 'true'
        });
console.log(product)
        await createProductImages(product.id, uploadedImages);
        // This requires a product image service function.
        // We'll implement it in the next step.

        return res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: {
                ...product,
                images: uploadedImages
            }
        });

    } catch (error) {
        console.error('Create product error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Get All Products
export const getProductsController = async (
    req: Request,
    res: Response
) => {
    try {
        const products = await getProducts();

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Get Product By ID
export const getProductByIdController = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        const product = await getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Update Product
export const updateProductController = async (
    req: Request<{ id: string }, {}, Partial<CreateProductInput>>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        const existingProduct = await getProductById(id);

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const {
            category_id,
            name,
            slug,
            description,
            sku,
            price,
            compare_at_price,
            stock_quantity,
            is_active
        } = req.body;

        const updatedData = await updateProduct(id, {
            category_id: category_id !== undefined ? Number(category_id) : undefined,
            name,
            slug,
            description,
            sku,
            price: price !== undefined ? Number(price) : undefined,
            compare_at_price: compare_at_price !== undefined
                ? Number(compare_at_price)
                : undefined,
            stock_quantity: stock_quantity !== undefined
                ? Number(stock_quantity)
                : undefined,
            is_active: is_active === undefined
                ? undefined
                : is_active === true || is_active === 'true'
        });

        let oldImages: string[] = [];

        if (req.files && Array.isArray(req.files) && req.files.length > 0) {
            const uploadedImages = await Promise.all(
                req.files.map(file =>
                    uploadToCloudinary(file.buffer, 'ecommerce/products')
                )
            );

            oldImages = await replaceProductImages(id, uploadedImages);
        }

        // Delete old Cloudinary images after replacement
        for (const publicId of oldImages) {
            await cloudinary.uploader.destroy(publicId);
        }

        return res.status(200).json({
            success: true,
            message: 'Product updated successfully'
        });

    } catch (error) {
        console.error('Update product error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Soft Delete
export const softDeleteProductController = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        const deleted = await softDeleteProduct(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Product not found or already inactive'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Product soft deleted successfully'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Hard Delete
export const hardDeleteProductController = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        const product = await getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const deleted = await hardDeleteProduct(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        for (const image of product.images) {
            if (image.image_public_id) {
                await cloudinary.uploader.destroy(image.image_public_id);
            }
        }

        return res.status(200).json({
            success: true,
            message: 'Product permanently deleted'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};