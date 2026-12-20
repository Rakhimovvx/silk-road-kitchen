# Plan — Phase 3: Book a table

## 1. Types and data
1. Add `Table`, `Customer`, `BookingStatus`, `OrderItem`, `Booking` to `src/types.ts`.
2. Create `src/data/tables.ts`: 6 tables and some bookings of other guests (to test "no table free").
3. Create `src/data/dates.ts`: the next 7 days and the times 12:00–21:00.

## 2. Logic (sequence diagram)
1. `isFree(table, date, time, bookings)` — no other booking on this table within 2 hours.
2. `findFreeTable(date, time, guests, bookings)` — the smallest free table with enough seats.
3. `suggestTime(date, time, guests, bookings)` — the nearest time with a free table.

## 3. Shared state
1. `src/context/booking-context.tsx` keeps the booking being made and the list of bookings.

## 4. Book a table screen
1. Date, time, guests (− and +), name and phone.
2. Shows "Table found for 4 guests" or "No table free" with a button for the suggested time.
3. "Book a table" on Home opens this screen.

## 5. Check
1. `npx tsc --noEmit`; try Friday 19:00 for 4 and Saturday 19:00 for 4.
