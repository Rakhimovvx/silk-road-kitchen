import { MenuItem } from '@/types';

// Mock menu of the restaurant
export const MENU: MenuItem[] = [
  { id: 'plov', name: 'Plov', category: 'Main dishes', price: 60000, prepMinutes: 120, emoji: '🍚',
    description: 'Tashkent plov with lamb, carrots and chickpeas, cooked in a kazan.' },
  { id: 'lagman', name: 'Lagman', category: 'Main dishes', price: 40000, prepMinutes: 30, emoji: '🍜',
    description: 'Hand-pulled noodles with beef and vegetables.' },
  { id: 'manti', name: 'Manti', category: 'Main dishes', price: 42000, prepMinutes: 45, emoji: '🥟',
    description: 'Steamed dumplings with lamb and onion.' },
  { id: 'shashlik', name: 'Shashlik', category: 'Main dishes', price: 45000, prepMinutes: 40, emoji: '🍢',
    description: 'Lamb skewers grilled on charcoal.' },
  { id: 'achichuk', name: 'Salad Achichuk', category: 'Salads', price: 30000, prepMinutes: 10, emoji: '🥗',
    description: 'Tomatoes, onion and hot pepper.' },
  { id: 'samsa', name: 'Samsa', category: 'Starters', price: 15000, prepMinutes: 30, emoji: '🥐',
    description: 'Baked pastry with meat, from the tandoor.' },
  { id: 'tea', name: 'Green tea', category: 'Drinks', price: 10000, prepMinutes: 5, emoji: '🍵',
    description: 'A pot of green tea.' },
  { id: 'kompot', name: 'Kompot', category: 'Drinks', price: 12000, prepMinutes: 5, emoji: '🍹',
    description: 'Cold fruit drink.' },
];

// Find one dish by its id
export function getMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}

// Show a price like "60 000 UZS"
export function formatUZS(price: number): string {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
