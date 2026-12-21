import type {
  IProduct,
  IProductDetailResponse,
  IProductParams,
  IProductResponse,
} from "../../interfaces/product";
import { http } from "../http";


// Get All Products
export const getProducts = (params?: IProductParams) => {
  return http.get<IProductResponse>("/products", { params });
};

// Get Product By ID
export const getProduct = (id: number) => {
  return http.get<IProductDetailResponse>(`/products/${id}`);
};

// Create Product
export const createProduct = (data: FormData) => {
  return http.post<IProduct>("/products", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Update Product
export const updateProduct = (id: number, data: FormData) => {
  return http.put<IProduct>(`/products/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Soft Delete Product
export const deleteProduct = (id: number) => {
  return http.delete(`/products/${id}`);
};

// Hard Delete Product
export const hardDeleteProduct = (id: number) => {
  return http.delete(`/products/${id}/hard`);
};