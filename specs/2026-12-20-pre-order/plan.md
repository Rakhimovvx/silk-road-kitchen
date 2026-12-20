# Plan — Phase 4: Pre-order

## 1. Logic
1. `src/logic/preorder.ts`: `total(preOrder)`, `startCookingTime(preOrder, time)`, `canPreOrder(date, time)`.
2. `createBooking(...)` in `src/logic/booking.ts`: status `confirmed` and a confirmation number.
3. `src/logic/kitchen.ts`: `sendToKitchen(booking)` (mock: prints the dishes).

## 2. State
1. The context keeps the chosen dishes and has `setQuantity`, `addToPreOrder`, `confirm`.

## 3. Screens
1. `src/app/pre-order.tsx`: dishes with − and +, total in UZS, cooking start time, "Confirm booking".
2. "Add to pre-order" button on the dish details screen.
3. `src/app/confirmed.tsx`: confirmation number, date, time, table, guests, dishes, total.
4. "Continue" on Book a table opens the pre-order.

## 4. Check
1. `npx tsc --noEmit`; walk the user flow: Friday 19:00, 4 guests, 1 plov + 2 salads.
