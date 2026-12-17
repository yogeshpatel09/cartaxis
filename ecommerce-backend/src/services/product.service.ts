import { ResultSetHeader, RowDataPacket } from "mysql2";
import { CreateProductInput } from "../types/product.types.js";
import pool from "../config/DB.js";


// Create Product
export const createProduct = async (data: CreateProductInput) => {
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
    } = data;

    const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO products
        (category_id, name, slug, description, sku, price,
        compare_at_price, stock_quantity, is_active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            category_id,
            name,
            slug,
            description ?? null,
            sku ?? null,
            price,
            compare_at_price ?? null,
            stock_quantity ?? 0,
            is_active ?? true
        ]
    );

    return { id: result.insertId, ...data };
};


// Get All Products
export const getProducts = async () => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT p.*, c.name AS category_name
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.is_active = TRUE
         ORDER BY p.created_at DESC`
    );

    return rows;
};


// Get Product By ID
export const getProductById = async (id: number) => {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT p.*, c.name AS category_name
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.id = ?`,
        [id]
    );

    if (!rows.length) return null;

    const [images] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
        [id]
    );

    return {
        ...rows[0],
        images
    };
};


// Update Product
export const updateProduct = async (
    id: number,
    data: Partial<CreateProductInput>
) => {
    const fields = Object.keys(data) as (keyof CreateProductInput)[];

    if (!fields.length) return false;

    const allowedFields: (keyof CreateProductInput)[] = [
        'category_id',
        'name',
        'slug',
        'description',
        'sku',
        'price',
        'compare_at_price',
        'stock_quantity',
        'is_active'
    ];

    const validFields = fields.filter(field =>
        allowedFields.includes(field)
    );

    if (!validFields.length) return false;

    const values = validFields.map(field => data[field]);

    const query = `UPDATE products SET
        ${validFields.map(field => `${field} = ?`).join(', ')}
        WHERE id = ?`;

    const [result] = await pool.execute<ResultSetHeader>(
        {
            sql: query,
            values: [...values, id]
        }
    );

    return result.affectedRows > 0;
};


// Soft Delete
export const softDeleteProduct = async (id: number) => {
    const [result] = await pool.execute<ResultSetHeader>(
        'UPDATE products SET is_active = FALSE WHERE id = ? AND is_active = TRUE',
        [id]
    );

    return result.affectedRows > 0;
};


// Hard Delete
export const hardDeleteProduct = async (id: number) => {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM products WHERE id = ?',
        [id]
    );

    return result.affectedRows > 0;
};