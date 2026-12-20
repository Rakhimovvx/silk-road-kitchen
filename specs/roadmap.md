# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen grouped by category, with photo, name and price in UZS
- [ ] Dish details screen

## Phase 3 — Book a table
- [ ] Types `Table`, `Customer`, `Booking`, `BookingStatus` and mock data for 6 tables
- [ ] "Book a table" screen as in the wireframe: date, time, guests (− and +)
- [ ] `isFree(table, date, time)` and `findFreeTable(date, time, guests)` as in the sequence diagram
- [ ] Show "Table found" or "No table free" with a button to choose another time
- [ ] Suggest the nearest free time when no table is free (decision in the user flow)

## Phase 4 — Pre-order
- [ ] Types `OrderItem` and `PreOrder`; functions `total()` and `startCookingTime()`
- [ ] Pre-order screen: dishes with − and + buttons, total in UZS, cooking start time
- [ ] "Add to pre-order" button on the dish details screen
- [ ] Rule from the chef: a pre-order is only allowed at least 2 hours before the booking
- [ ] "Confirm booking" creates the `Booking` with status `confirmed` and a confirmation number
- [ ] "Booking confirmed" screen with the number, date, table and pre-order

## Phase 5 — My Bookings
- [ ] Save bookings on the phone with AsyncStorage
- [ ] My Bookings screen: list of bookings with date, guests, pre-order and status
- [ ] "Cancel" button changes the status to `cancelled` and frees the table
- [ ] Customer name and phone are asked once on the booking screen and saved

## Phase 6 — Polish
- [ ] Check every button is at least 56 px high and text at least 18 pt
- [ ] Check the whole flow from the user flow diagram on Android and iPhone

Later (not planned yet): online payment, reviews, loyalty points.
