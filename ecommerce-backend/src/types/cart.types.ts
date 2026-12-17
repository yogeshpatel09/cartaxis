export interface ICart {
    id: number;
    user_id: number;
    created_at: Date;
    updated_at: Date;
}

export interface ICartItem {
    id: number;
    cart_id: number;
    product_id: number;
    quantity: number;
    created_at: Date;
    updated_at: Date;
}

export interface AddToCartInput {
    product_id: number;
    quantity: number;
}

export interface UpdateCartInput {
    quantity: number;
}