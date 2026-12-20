# Requirements — Phase 3: Book a table

## Scope
- Book a table screen as in `docs/wireframes/04-book-a-table.png`.
- The check for a free table follows the sequence diagram: App → BookingService
  (`findFreeTable`) → Table (`isFree`).
- The decision from the user flow: when no table is free, suggest another time.

## Decisions
- 6 tables: 2, 2, 4, 4, 6 and 8 seats. A booking holds a table for 2 hours.
- Dates: today and the next 6 days. Times: every hour from 12:00 to 21:00.
- Guests: 1 to 8 with − and + buttons.
- Name and phone are typed on this screen (no login).
- Bookings of other guests are mock data: next Saturday at 19:00 and 20:00 all tables are taken.
- "Continue" goes to the pre-order in phase 4; for now it shows a message.

## Context
- Sequence diagram: `docs/uml/sequence-diagram.png`. Class diagram: `docs/uml/class-diagram.png`.
