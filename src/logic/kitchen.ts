import { getMenuItem } from '@/data/menu';
import { Booking } from '@/types';
import { startCookingTime } from './preorder';

// Send the pre-order to the kitchen (mock: there is no server yet)
export function sendToKitchen(booking: Booking): void {
  if (!booking.preOrder) return;
  console.log(`Kitchen: booking ${booking.confirmationNo}, ${booking.date} ${booking.time}`);
  for (const item of booking.preOrder.items) {
    console.log(`  ${getMenuItem(item.menuItemId)?.name} x ${item.quantity}`);
  }
  console.log(`  Start cooking at ${startCookingTime(booking.preOrder, booking.time)}`);
}
