// Types from the class diagram in docs/uml/

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number; // UZS
  prepMinutes: number;
  description: string;
  emoji: string; // photo placeholder
};
