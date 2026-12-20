# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files (`data/menu.ts`, `data/tables.ts`), no server yet | Fast to build; menu items and the 6 restaurant tables are written in code, photos are placeholders |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`) | Bookings stay on the phone after closing the app, and "My Bookings" works without a server |
| Styling | React Native `StyleSheet` | Brand colours: dark red `#8B1E2D`, sand `#F4E9D8`, text `#222`. Body text at least 18 pt, buttons at least 56 px high (for Aziza's parents) |

## Data model
The data model follows the class diagram in `docs/uml/`. All types live in `types.ts`.
- `MenuItem`: `id`, `name`, `category`, `price` (UZS, integer), `prepMinutes`, `description`
- `Table`: `number`, `seats`
- `Customer`: `name`, `phone`
- `BookingStatus`: `'requested' | 'confirmed' | 'cancelled'`
- `OrderItem`: `menuItemId`, `quantity`
- `PreOrder`: `items: OrderItem[]`, with functions `total()` and `startCookingTime()`
- `Booking`: `id`, `confirmationNo`, `customer`, `tableNumber`, `date`, `time`, `guests`, `status`, `preOrder?`

Business functions are plain TypeScript functions in `logic/`: `isFree`, `findFreeTable`,
`total`, `startCookingTime`, `createBooking`.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No state libraries (Redux, MobX): React state and Context are enough
- No UI kits: only built-in React Native components
- No online payment
