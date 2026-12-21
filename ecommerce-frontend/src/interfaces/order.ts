export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentMethod = "razorpay" | "cod";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface ICreateOrder {
  address_id: number;
  payment_method?: PaymentMethod;
  shipping_fee?: number;
  notes?: string;
}

export interface IUpdateOrderStatus {
  order_status: OrderStatus;
}