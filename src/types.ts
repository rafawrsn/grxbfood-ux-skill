export type RequestStatus = 'awaiting_response' | 'accepted' | 'unable_to_fulfill';

export interface OrderRequest {
  id: string;
  order_id: string;
  message: string;
  status: RequestStatus;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 'placed' | 'preparing' | 'delivering' | 'completed';

export interface OrderItem {
  name: string;
  qty: number;
}

export interface SampleOrder {
  id: string;
  restaurant: string;
  restaurantAddress: string;
  status: OrderStatus;
  placedAt: Date;
  items: OrderItem[];
  subtotal: string;
  deliveryFee: string;
  total: string;
  deliveryAddress: string;
  eligibleWindowMinutes: number;
}

export type EligibilityOverride = 'auto' | 'eligible' | 'expired';

export interface DemoState {
  eligibility: EligibilityOverride;
}
