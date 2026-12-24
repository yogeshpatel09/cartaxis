import type {
  IAddress,
  IAddressMutationResponse,
  IAddressResponse,
  ICreateAddress,
  ICreatedAddress,
  IUpdateAddress,
} from "../../interfaces/address";
import { http } from "../http";


// Create Address
export const createAddress = (data: ICreateAddress) => {
  return http.post<IAddressResponse<ICreatedAddress>>("/addresses", data);
};

// Get All Addresses
export const getAddresses = () => {
  return http.get<IAddressResponse<IAddress[]>>("/addresses");
};

// Get Address By ID
export const getAddress = (id: number) => {
  return http.get<IAddressResponse<IAddress>>(`/addresses/${id}`);
};

// Update Address
export const updateAddress = (id: number, data: IUpdateAddress) => {
  return http.put<IAddressMutationResponse>(`/addresses/${id}`, data);
};

// Delete Address
export const deleteAddress = (id: number) => {
  return http.delete<IAddressMutationResponse>(`/addresses/${id}`);
};

// Set Default Address
export const setDefaultAddress = (id: number) => {
  return http.patch<IAddressMutationResponse>(`/addresses/${id}/default`);
};