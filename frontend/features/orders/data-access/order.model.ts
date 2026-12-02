export type OrderStatus = 'draft' | 'submitted' | 'approved' | 'rejected';

export interface Order {
  id: string;
  number: string;
  customerName: string;
  status: OrderStatus;
  total: { amount: string; currency: string }; // minor units as string
  createdAt: string;
}

export interface OrdersPage {
  items: Order[];
  nextCursor: string | null;
}

export interface OrderFilters {
  status: OrderStatus | null;
  search: string;
}

export interface CreateOrderInput {
  customerId: string;
  lines: { productId: string; quantity: number }[];
  notes: string;
}
