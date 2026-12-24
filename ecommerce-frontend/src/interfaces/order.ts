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

export interface IOrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_sku: string | null;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface IOrder {
  id: number;
  order_number: string;
  user_id: number;
  address_id: number;
  full_name: string;
  mobile: string;
  address_line1: string;
  address_line2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  subtotal: number;
  shipping_fee: number;
  discount: number;
  grand_total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  items?: IOrderItem[];
}

export type ICreatedOrder = Pick<
  IOrder,
  | "id"
  | "order_number"
  | "user_id"
  | "subtotal"
  | "shipping_fee"
  | "discount"
  | "grand_total"
  | "payment_method"
  | "payment_status"
  | "order_status"
>;