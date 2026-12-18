
export interface CreatePaymentInput {
  order_id: number;
}
export interface VerifyPaymentInput {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}