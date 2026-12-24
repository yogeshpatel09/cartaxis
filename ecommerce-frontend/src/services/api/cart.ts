import type {
  IAddToCart,
  IAddToCartResult,
  ICartResponse,
  IUpdateCart,
} from "../../interfaces/cart";
import type { IApiMessageResponse, IApiResponse } from "../../interfaces/api";
import { http } from "../http";


// Add Product To Cart
export const addToCart = (data: IAddToCart) => {
  return http.post<IApiResponse<IAddToCartResult>>("/cart", data);
};

// Get Cart
export const getCart = () => {
  return http.get<ICartResponse>("/cart");
};

// Update Cart Item Quantity
export const updateCartItem = (id: number, data: IUpdateCart) => {
  return http.put<IApiMessageResponse>(`/cart/${id}`, data);
};

// Remove Cart Item
export const removeCartItem = (id: number) => {
  return http.delete<IApiMessageResponse>(`/cart/${id}`);
};

// Clear Cart
export const clearCart = () => {
  return http.delete<IApiMessageResponse>("/cart");
};