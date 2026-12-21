

// Customer APIs

import type { ICreateOrder, IUpdateOrderStatus } from "../../interfaces/order";
import { http } from "../http";

// Create Order
export const createOrder = (data: ICreateOrder) => {
  return http.post("/orders", data);
};

// Get User Orders
export const getUserOrders = () => {
  return http.get("/orders");
};

// Get Order By ID
export const getOrder = (id: number) => {
  return http.get(`/orders/${id}`);
};

// Cancel Order
export const cancelOrder = (id: number) => {
  return http.delete(`/orders/${id}`);
};


// Admin APIs

// Get All Orders
export const getAllOrders = () => {
  return http.get("/admin/orders");
};

// Update Order Status
export const updateOrderStatus = (
  id: number,
  data: IUpdateOrderStatus
) => {
  return http.patch(`/admin/orders/${id}/status`, data);
};