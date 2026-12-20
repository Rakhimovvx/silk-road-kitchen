import { TIMES, toMinutes } from '@/data/dates';
import { TABLES } from '@/data/tables';
import { Booking, Table } from '@/types';

// A table is free if it has no other booking within 2 hours of this time
export function isFree(table: Table, date: string, time: string, bookings: Booking[]): boolean {
  return !bookings.some(
    (b) =>
      b.tableNumber === table.number &&
      b.date === date &&
      b.status !== 'cancelled' &&
      Math.abs(toMinutes(b.time) - toMinutes(time)) < 120
  );
}

// The smallest free table with enough seats, or null
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const fitting = TABLES.filter((t) => t.seats >= guests).sort((a, b) => a.seats - b.seats);
  for (const table of fitting) {
    if (isFree(table, date, time, bookings)) return table;
  }
  return null;
}

// The nearest other time on the same day with a free table, or null
export function suggestTime(date: string, time: string, guests: number, bookings: Booking[]): string | null {
  const others = TIMES.filter((t) => t !== time).sort(
    (a, b) => Math.abs(toMinutes(a) - toMinutes(time)) - Math.abs(toMinutes(b) - toMinutes(time))
  );
  for (const t of others) {
    if (findFreeTable(date, t, guests, bookings)) return t;
  }
  return null;
}
