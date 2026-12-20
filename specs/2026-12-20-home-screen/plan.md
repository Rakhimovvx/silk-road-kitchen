# Plan — Phase 1: Home screen

## 1. Clean the template
1. Run `npm run reset-project` and keep the `app/` folder.

## 2. Tabs
1. Create `app/(tabs)/_layout.tsx` with the tabs Home, Menu, My Bookings.
2. Create `index.tsx`, `menu.tsx`, `bookings.tsx` with a title text.

## 3. Home screen
1. Show the restaurant name, a photo placeholder and the opening hours.
2. Add the buttons "Book a table" and "View menu".
3. "View menu" switches to the Menu tab.

## 4. Check
1. Run `npx tsc --noEmit`.
2. Run `npx expo start` and compare with the wireframe.
