import type { Request, Response } from 'express';
import uploadToCloudinary from '../services/cloudinary.service.js';

export const uploadImage = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an image'
            });
        }

        const folder = req.body.folder;

        if (!['products', 'categories'].includes(folder)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid upload folder'
            });
        }

        const result = await uploadToCloudinary(
            req.file.buffer,
            `ecommerce/${folder}`
        );

        return res.status(200).json({
            success: true,
            message: 'Image uploaded successfully',
            data: result
        });

    } catch (error) {
        console.error('Image upload error:', error);

        return res.status(500).json({
            success: false,
            message: 'Image upload failed'
        });
    }
};