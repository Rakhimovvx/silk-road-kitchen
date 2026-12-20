# Plan — Phase 5: My Bookings

## 1. Saving
1. Load bookings and the customer from AsyncStorage when the app starts.
2. Save them every time they change.

## 2. Cancel
1. `cancel(id)` in the context sets the status to `cancelled`; the table becomes free again.

## 3. My Bookings screen
1. List of the guest's bookings with `BookingCard` and the status.
2. "Cancel booking" button for confirmed bookings, with a question "Are you sure?".
3. When there are no bookings: a text and a "Book a table" button.

## 4. Check
1. `npx tsc --noEmit`; book, close and reopen the app, cancel a booking.
