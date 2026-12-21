import type {
  IAddToCart,
  ICartItem,
  ICartResponse,
  IUpdateCart,
} from "../../interfaces/cart";
import { http } from "../http";


// Add Product To Cart
export const addToCart = (data: IAddToCart) => {
  return http.post<ICartItem>("/cart", data);
};

// Get Cart
export const getCart = () => {
  return http.get<ICartResponse>("/cart");
};

// Update Cart Item Quantity
export const updateCartItem = (id: number, data: IUpdateCart) => {
  return http.put<ICartItem>(`/cart/${id}`, data);
};

// Remove Cart Item
export const removeCartItem = (id: number) => {
  return http.delete(`/cart/${id}`);
};

// Clear Cart
export const clearCart = () => {
  return http.delete("/cart");
};