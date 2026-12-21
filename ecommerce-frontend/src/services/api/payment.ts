import type { ICreatePayment, IVerifyPayment } from "../../interfaces/payment";
import { http } from "../http";


// Create Razorpay Order
export const createPaymentOrder = (data: ICreatePayment) => {
  return http.post("/payments/create-order", data);
};

// Verify Razorpay Payment
export const verifyPayment = (data: IVerifyPayment) => {
  return http.post("/payments/verify", data);
};