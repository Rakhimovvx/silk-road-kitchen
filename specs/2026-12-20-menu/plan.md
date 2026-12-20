# Plan — Phase 2: Menu

## 1. Data
1. Create `src/types.ts` with the `MenuItem` type from the class diagram.
2. Create `src/data/menu.ts` with 8 dishes in 4 categories.
3. Add `formatUZS(price)` that shows `60 000 UZS`.

## 2. Menu screen
1. Show the dishes grouped by category (`SectionList`).
2. Each row: photo placeholder, name, price in UZS. Tapping a row opens the dish.

## 3. Dish details
1. Create `src/app/dish/[id].tsx`: big photo, name, description, price, preparation time.

## 4. Check
1. `npx tsc --noEmit`, then open Menu and tap Plov.
