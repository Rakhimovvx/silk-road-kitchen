import { fromMinutes, toMinutes } from '@/data/dates';
import { getMenuItem } from '@/data/menu';
import { PreOrder } from '@/types';

// Total price of the pre-order in UZS
export function total(preOrder: PreOrder): number {
  let sum = 0;
  for (const item of preOrder.items) {
    const dish = getMenuItem(item.menuItemId);
    if (dish) sum += dish.price * item.quantity;
  }
  return sum;
}

// When the kitchen must start: booking time minus the longest preparation time
export function startCookingTime(preOrder: PreOrder, time: string): string {
  let longest = 0;
  for (const item of preOrder.items) {
    const dish = getMenuItem(item.menuItemId);
    if (dish && dish.prepMinutes > longest) longest = dish.prepMinutes;
  }
  return fromMinutes(Math.max(0, toMinutes(time) - longest));
}

// Chef's rule: a pre-order only if the booking is at least 2 hours from now
export function canPreOrder(date: string, time: string): boolean {
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  const booking = new Date(y, m - 1, d, h, min);
  return booking.getTime() - Date.now() >= 2 * 60 * 60 * 1000;
}
