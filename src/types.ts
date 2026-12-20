// Types from the class diagram in docs/uml/

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number; // UZS
  prepMinutes: number;
  description: string;
  emoji: string; // photo placeholder
};

export type Table = {
  number: number;
  seats: number;
};

export type Customer = {
  name: string;
  phone: string;
};

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

// One dish of a pre-order and how many
export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

// A pre-order belongs to exactly one booking
export type PreOrder = {
  items: OrderItem[];
};

export type Booking = {
  id: string;
  confirmationNo: string;
  customer: Customer;
  tableNumber: number;
  date: string; // "2026-12-25"
  time: string; // "19:00"
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
};
