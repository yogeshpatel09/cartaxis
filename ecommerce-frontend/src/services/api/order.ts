

// Customer APIs

import type {
  ICreateOrder,
  ICreatedOrder,
  IOrder,
  IUpdateOrderStatus,
} from "../../interfaces/order";
import type { IApiMessageResponse, IApiResponse } from "../../interfaces/api";
import { http } from "../http";

// Create Order
export const createOrder = (data: ICreateOrder) => {
  return http.post<IApiResponse<ICreatedOrder>>("/orders", data);
};

// Get User Orders
export const getUserOrders = () => {
  return http.get<IApiResponse<IOrder[]>>("/orders");
};

// Get Order By ID
export const getOrder = (id: number) => {
  return http.get<IApiResponse<IOrder>>(`/orders/${id}`);
};

// Cancel Order
export const cancelOrder = (id: number) => {
  return http.delete<IApiMessageResponse>(`/orders/${id}`);
};


// Admin APIs

// Get All Orders
export const getAllOrders = () => {
  return http.get<IApiResponse<IOrder[]>>("/admin/orders");
};

// Update Order Status
export const updateOrderStatus = (
  id: number,
  data: IUpdateOrderStatus
) => {
  return http.patch<IApiMessageResponse>(`/admin/orders/${id}/status`, data);
};