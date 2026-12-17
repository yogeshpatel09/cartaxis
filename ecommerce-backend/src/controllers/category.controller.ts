import type { Request, Response } from 'express';
import { createCategories, deleteCategory, updateCategory } from '../services/category.service.js';
import pool from '../config/DB.js';
import uploadToCloudinary from '../services/cloudinary.service.js';
import cloudinary from '../config/cloudinary.js';

export interface ICategory {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image_url: string | null;
    image_public_id: string | null;
    is_active: boolean;
}
export interface CreateCategoryInput {
    name: string;
    slug: string;
    description?: string;
    image_url?: string | null;
    image_public_id?: string | null;
    is_active?: boolean;
}

export interface CreateCategoryInput {
    name: string;
    slug: string;
    description?: string;
    image_url?: string | null;
    image_public_id?: string | null;
    is_active?: boolean;
}

export const createCategory = async (
    req: Request<{}, {}, CreateCategoryInput>,
    res: Response
) => {
    try {
        const { name, slug, description } = req.body;

        // Convert FormData string into boolean
        const isActive =
            req.body.is_active === undefined
                ? true
                : String(req.body.is_active) === 'true';

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Category image is required'
            });
        }

        // Upload image to Cloudinary
        const image = await uploadToCloudinary(
            req.file.buffer,
            'ecommerce/categories'
        );

        // Save category in database
        const category = await createCategories({
            name,
            slug,
            description,
            image_url: image.url,
            image_public_id: image.public_id,
            is_active: isActive
        });

        return res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: category
        });

    } catch (error: unknown) {
        console.error('Create category error:', error);

        if (
            error instanceof Error &&
            'code' in error &&
            error.code === 'ER_DUP_ENTRY'
        ) {
            return res.status(409).json({
                success: false,
                message: 'Category name or slug already exists'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export const getCategories = async (req: Request, res: Response) => {
    try {
        const [result] = await pool.execute(
            'SELECT * FROM categories',
        );
        console.log(result)
        return res.status(200).json({
            success: true,
            message: "get categories successfully",
            data: result
        })
    } catch (error: unknown) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }

}
export const getOneCategories = async (
    req: Request<{ id: string }, {}, CreateCategoryInput>,
    res: Response) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID'
            });
        }
        const [result] = await pool.execute(
            'SELECT * FROM categories WHERE id = ?',
            [id]
        );
        console.log(result)
        return res.status(200).json({
            success: true,
            message: "get categories successfully",
            data: result
        })
    } catch (error: unknown) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }

}
export const updateCategoryController = async (
    req: Request<{ id: string }, {}, CreateCategoryInput>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID'
            });
        }

        const { name, slug, description } = req.body;

        const isActive =
            req.body.is_active === undefined
                ? undefined
                : req.body.is_active === 'true';

        let image_url: string | undefined;
        let image_public_id: string | undefined;

        if (req.file) {
            const image = await uploadToCloudinary(
                req.file.buffer,
                'ecommerce/categories'
            );

            image_url = image.url;
            image_public_id = image.public_id;
        }

        const category = await updateCategory(id, {
            name,
            slug,
            description,
            image_url,
            image_public_id,
            is_active: isActive
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        // Delete old image after successful database update
        if (
            image_public_id &&
            category.old_image_public_id
        ) {
            await cloudinary.uploader.destroy(
                category.old_image_public_id
            );
        }

        return res.status(200).json({
            success: true,
            message: 'Category updated successfully',
            data: category
        });

    } catch (error: unknown) {
        console.error('Update category error:', error);

        if (
            error instanceof Error &&
            'code' in error &&
            error.code === 'ER_DUP_ENTRY'
        ) {
            return res.status(409).json({
                success: false,
                message: 'Category name or slug already exists'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export const deleteCategoryController = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID'
            });
        }

        const category = await deleteCategory(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        // Delete category image from Cloudinary
        if (category.image_public_id) {
            await cloudinary.uploader.destroy(
                category.image_public_id
            );
        }

        return res.status(200).json({
            success: true,
            message: 'Category deleted successfully'
        });

    } catch (error) {
        console.error('Delete category error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};