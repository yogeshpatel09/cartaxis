import type {
  ICreatePayment,
  ICreatePaymentResponse,
  IVerifyPayment,
  IVerifyPaymentResponse,
} from "../../interfaces/payment";
import { http } from "../http";


// Create Razorpay Order
export const createPaymentOrder = (data: ICreatePayment) => {
  return http.post<ICreatePaymentResponse>("/payments/create-order", data);
};

// Verify Razorpay Payment
export const verifyPayment = (data: IVerifyPayment) => {
  return http.post<IVerifyPaymentResponse>("/payments/verify", data);
};