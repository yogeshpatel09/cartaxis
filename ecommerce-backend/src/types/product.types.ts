export interface IProduct {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string | null;
    sku: string | null;
    price: number;
    compare_at_price: number | null;
    stock_quantity: number;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}

export interface CreateProductInput {
    category_id: number;
    name: string;
    slug: string;
    description?: string;
    sku?: string;
    price: number;
    compare_at_price?: number;
    stock_quantity?: number;
    is_active?: boolean;
}