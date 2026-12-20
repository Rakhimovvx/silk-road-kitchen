import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { nextWeekday } from '@/data/dates';
import { OTHER_BOOKINGS } from '@/data/tables';
import { createBooking, findFreeTable } from '@/logic/booking';
import { sendToKitchen } from '@/logic/kitchen';
import { canPreOrder } from '@/logic/preorder';
import { Booking, Customer, OrderItem } from '@/types';

// The booking the guest is making right now
export type Draft = {
  date: string;
  time: string;
  guests: number;
  customer: Customer;
};

type BookingState = {
  draft: Draft;
  setDraft: (d: Draft) => void;
  items: OrderItem[]; // dishes of the pre-order being made
  setQuantity: (menuItemId: string, quantity: number) => void;
  addToPreOrder: (menuItemId: string) => void;
  confirm: () => Booking | null;
  cancel: (id: string) => void;
  bookings: Booking[]; // bookings of this guest
  allBookings: Booking[]; // this guest + other guests, to check free tables
};

const BookingContext = createContext<BookingState | null>(null);

// Keeps the draft, the pre-order and the bookings for all screens
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>({
    date: nextWeekday(5),
    time: '19:00',
    guests: 4,
    customer: { name: '', phone: '' },
  });
  const [items, setItems] = useState<OrderItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [loaded, setLoaded] = useState(false);

  const allBookings = [...OTHER_BOOKINGS, ...bookings];

  // Load saved bookings and the customer when the app starts
  useEffect(() => {
    async function load() {
      const savedBookings = await AsyncStorage.getItem('bookings');
      const savedCustomer = await AsyncStorage.getItem('customer');
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      if (savedCustomer) setDraft((d) => ({ ...d, customer: JSON.parse(savedCustomer) }));
      setLoaded(true);
    }
    load();
  }, []);

  // Save the bookings every time they change
  useEffect(() => {
    if (loaded) AsyncStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings, loaded]);

  // Set how many of one dish; 0 removes it
  function setQuantity(menuItemId: string, quantity: number) {
    const others = items.filter((i) => i.menuItemId !== menuItemId);
    setItems(quantity > 0 ? [...others, { menuItemId, quantity }] : others);
  }

  // Add one more of a dish
  function addToPreOrder(menuItemId: string) {
    const current = items.find((i) => i.menuItemId === menuItemId);
    setQuantity(menuItemId, (current?.quantity ?? 0) + 1);
  }

  // Create the booking and the pre-order, notify the kitchen (sequence diagram, step 5)
  function confirm(): Booking | null {
    const table = findFreeTable(draft.date, draft.time, draft.guests, allBookings);
    if (!table) return null;
    const dishes = canPreOrder(draft.date, draft.time) ? items : [];
    const booking = createBooking(draft.customer, table, draft.date, draft.time, draft.guests, dishes);
    setBookings([booking, ...bookings]);
    sendToKitchen(booking);
    AsyncStorage.setItem('customer', JSON.stringify(draft.customer));
    setItems([]);
    return booking;
  }

  // Cancel a booking: its table becomes free again
  function cancel(id: string) {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)));
  }

  return (
    <BookingContext.Provider
      value={{ draft, setDraft, items, setQuantity, addToPreOrder, confirm, cancel, bookings, allBookings }}>
      {children}
    </BookingContext.Provider>
  );
}

// Use the booking state in a screen
export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) throw new Error('useBooking must be inside BookingProvider');
  return state;
}
