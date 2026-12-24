export interface ICart {
  id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface ICartItem {
  id: number;
  cart_id?: number;
  product_id: number;
  quantity: number;
  name: string;
  slug: string;
  price: number;
  subtotal: number;
  image_url?: string | null;
}

export interface IAddToCart {
  product_id: number;
  quantity: number;
}

export interface IAddToCartResult {
  cart_id: number;
  product_id: number;
  quantity: number;
}

export interface IUpdateCart {
  quantity: number;
}

export interface ICartResponse {
  success: boolean;
  message?: string;
  data: {
    cart_id: number;
    items: ICartItem[];
    total: number;
  };
}