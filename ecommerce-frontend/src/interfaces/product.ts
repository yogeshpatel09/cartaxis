export interface IProduct {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  image_url: string;
  description: string | null;
  sku: string | null;
  price: number;
  compare_at_price: number | null;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category_name?: string;
  images?: IProductImage[];
}

export interface IProductImage {
  id: number;
  product_id: number;
  image_url: string;
  image_public_id: string | null;
  is_primary: boolean;
  sort_order: number;
}

export interface ICreateProduct {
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

export type IUpdateProduct = Partial<ICreateProduct>;

export interface IProductParams {
  page?: number;
  limit?: number;
  search?: string;
  category_id?: number;
}

export interface IProductResponse {
  success: boolean;
  message: string;
  data: IProduct[];
}

export interface IProductDetailResponse {
  success: boolean;
  message: string;
  data: IProduct;
}