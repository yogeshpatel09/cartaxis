import type { IAddress, ICreateAddress, IUpdateAddress } from "../../interfaces/address";
import { http } from "../http";


// Create Address
export const createAddress = (data: ICreateAddress) => {
  return http.post<IAddress>("/addresses", data);
};

// Get All Addresses
export const getAddresses = () => {
  return http.get<IAddress[]>("/addresses");
};

// Get Address By ID
export const getAddress = (id: number) => {
  return http.get<IAddress>(`/addresses/${id}`);
};

// Update Address
export const updateAddress = (id: number, data: IUpdateAddress) => {
  return http.put<IAddress>(`/addresses/${id}`, data);
};

// Delete Address
export const deleteAddress = (id: number) => {
  return http.delete(`/addresses/${id}`);
};

// Set Default Address
export const setDefaultAddress = (id: number) => {
  return http.patch<IAddress>(`/addresses/${id}/default`);
};