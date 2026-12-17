import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/DB.js";
import { CreateCategoryInput } from "../controllers/category.controller.js";

export const createCategories = async ({
    name,
    slug,
    description,
    image_url,
    image_public_id,
    is_active
}: CreateCategoryInput) => {

    const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO categories
        (name, slug, description, image_url, image_public_id, is_active)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            name,
            slug,
            description ?? null,
            image_url ?? null,
            image_public_id ?? null,
            is_active ?? true
        ]
    );

    return {
        id: result.insertId,
        name,
        slug,
        description: description ?? null,
        image_url: image_url ?? null,
        image_public_id: image_public_id ?? null,
        is_active: is_active ?? true
    };
};

export const updateCategory = async (
    id: number,
    data: {
        name?: string;
        slug?: string;
        description?: string;
        image_url?: string;
        image_public_id?: string;
        is_active?: boolean;
    }
) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM categories WHERE id = ?',
        [id]
    );

    if (!rows.length) return null;

    const oldCategory = rows[0];

    const updated = {
        name: data.name ?? oldCategory.name,
        slug: data.slug ?? oldCategory.slug,
        description: data.description ?? oldCategory.description,
        image_url: data.image_url ?? oldCategory.image_url,
        image_public_id: data.image_public_id ?? oldCategory.image_public_id,
        is_active: data.is_active ?? Boolean(oldCategory.is_active)
    };

    await pool.execute(
        `UPDATE categories SET
            name = ?,
            slug = ?,
            description = ?,
            image_url = ?,
            image_public_id = ?,
            is_active = ?
        WHERE id = ?`,
        [
            updated.name,
            updated.slug,
            updated.description,
            updated.image_url,
            updated.image_public_id,
            updated.is_active,
            id
        ]
    );

    return {
        ...updated,
        id,
        old_image_public_id: oldCategory.image_public_id
    };
};


export const deleteCategory = async (id: number) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM categories WHERE id = ?',
        [id]
    );

    if (!rows.length) return null;

    await pool.execute<ResultSetHeader>(
        'DELETE FROM categories WHERE id = ?',
        [id]
    );

    return rows[0];
};