# Requirements — Phase 4: Pre-order

## Scope
- Pre-order screen as in `docs/wireframes/05-pre-order.png`.
- Booking confirmed screen as in `docs/wireframes/06-booking-confirmed.png`.
- `PreOrder.total()` and the time when the kitchen must start cooking (class diagram).
- Confirm: create the booking and the pre-order, notify the kitchen, return a
  confirmation number (sequence diagram, step 5).

## Decisions
- Kitchen start time = booking time − the longest preparation time among the dishes
  (plov 120 min → 19:00 booking starts at 17:00).
- Chef's rule: a pre-order is allowed only if the booking is at least 2 hours from now.
  Otherwise the guest sees a message and can book without dishes.
- A pre-order is optional: with no dishes the booking has no pre-order.
- Confirmation number: `SRK-` and 4 digits.
- The kitchen is mock code (`console.log`), there is no server.

## Context
- Malika (head chef) wants every dish and its quantity, not just the total.
