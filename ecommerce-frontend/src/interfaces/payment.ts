export interface ICreatePayment {
  order_id: number;
}

export interface IVerifyPayment {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface IRazorpayOrder {
  razorpay_order_id: string;
  amount: number;
  currency: string;
  key_id: string;
}

export interface ICreatePaymentResponse {
  message: string;
  data: IRazorpayOrder;
}

export interface IVerifyPaymentResponse {
  message: string;
  payment_status: string;
  order_status: string;
}

export interface IRazorpayCheckoutResult {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}