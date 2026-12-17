
export type OrderTrackingStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export interface CreateTrackingInput {
  order_status: OrderTrackingStatus;
  description?: string;
  location?: string;
}
