import pool from '../config/DB.js';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';

interface ProductImageInput {
    url: string;
    public_id: string;
}

export const createProductImages = async (
    productId: number,
    images: ProductImageInput[]
) => {
    for (const [index, image] of images.entries()) {
        await pool.execute<ResultSetHeader>(
            `INSERT INTO product_images
            (product_id, image_url, image_public_id, is_primary, sort_order)
            VALUES (?, ?, ?, ?, ?)`,
            [
                productId,
                image.url,
                image.public_id,
                index === 0,
                index
            ]
        );
    }
};

export const replaceProductImages = async (
    productId: number,
    images: ProductImageInput[]
) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT image_public_id FROM product_images WHERE product_id = ?',
        [productId]
    );

    const oldImages = rows.map(image => image.image_public_id);

    await pool.execute(
        'DELETE FROM product_images WHERE product_id = ?',
        [productId]
    );

    await createProductImages(productId, images);

    return oldImages;
};