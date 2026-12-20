import { Booking, Table } from '@/types';
import { nextWeekday } from './dates';

// The 6 tables of the restaurant
export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 6 },
  { number: 6, seats: 8 },
];

// Make a booking of another guest (mock data)
function other(tableNumber: number, date: string, time: string): Booking {
  return {
    id: `other-${tableNumber}-${date}-${time}`,
    confirmationNo: '',
    customer: { name: 'Other guest', phone: '' },
    tableNumber,
    date,
    time,
    guests: 2,
    status: 'confirmed',
  };
}

const friday = nextWeekday(5);
const saturday = nextWeekday(6);

// Bookings of other guests: Saturday evening is full
export const OTHER_BOOKINGS: Booking[] = [
  other(1, friday, '19:00'),
  other(2, friday, '19:00'),
  ...TABLES.map((t) => other(t.number, saturday, '19:00')),
  ...TABLES.map((t) => other(t.number, saturday, '20:00')),
];
