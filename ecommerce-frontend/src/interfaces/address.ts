export type AddressType = "home" | "work" | "other";

export interface IAddress {
  id: number;
  user_id: number;
  full_name: string;
  mobile: string;
  address_line1: string;
  address_line2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  address_type: AddressType;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface ICreateAddress {
  full_name: string;
  mobile: string;
  address_line1: string;
  address_line2?: string | null;
  landmark?: string | null;
  city: string;
  state: string;
  pincode: string;
  country?: string;
  address_type?: AddressType;
  is_default?: boolean;
}

export type IUpdateAddress = Partial<
  Omit<ICreateAddress, "is_default">
>;

export interface IAddressResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface IAddressMutationResponse {
  success: boolean;
  message: string;
}

export type ICreatedAddress = Omit<IAddress, "created_at" | "updated_at">;