# Requirements — Phase 5: My Bookings

## Scope
- My Bookings screen as in `docs/wireframes/07-my-bookings.png`.
- Bookings are saved on the phone with AsyncStorage (`tech-stack.md`).
- Cancel changes the status to `cancelled` (class diagram: `Booking.cancel()`).
- Name and phone are saved and filled in next time.

## Decisions
- Newest booking first. Cancelled bookings stay in the list, marked "Cancelled".
- Cancel asks "Are you sure?" first.
- No new libraries: AsyncStorage is already in `tech-stack.md`.

## Context
- Guests want to "know for sure that my table is booked" (README).
- Dilshod wants fewer no-shows: cancelling frees the table for other guests.
