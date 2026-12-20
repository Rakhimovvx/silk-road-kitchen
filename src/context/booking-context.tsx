import { createContext, ReactNode, useContext, useState } from 'react';

import { nextWeekday } from '@/data/dates';
import { OTHER_BOOKINGS } from '@/data/tables';
import { Booking, Customer } from '@/types';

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
  bookings: Booking[]; // bookings of this guest
  allBookings: Booking[]; // this guest + other guests, to check free tables
};

const BookingContext = createContext<BookingState | null>(null);

// Keeps the draft and the bookings for all screens
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>({
    date: nextWeekday(5),
    time: '19:00',
    guests: 4,
    customer: { name: '', phone: '' },
  });
  const [bookings] = useState<Booking[]>([]);

  const allBookings = [...OTHER_BOOKINGS, ...bookings];

  return (
    <BookingContext.Provider value={{ draft, setDraft, bookings, allBookings }}>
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
