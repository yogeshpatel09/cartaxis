
export type AddressType = 'home' | 'work' | 'other';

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
    created_at: Date;
    updated_at: Date;
}

export interface CreateAddressInput {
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

export type UpdateAddressInput = Partial<
    Omit<CreateAddressInput, 'is_default'>
>;
