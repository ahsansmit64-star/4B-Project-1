import type { MenuItem } from './data/menu';

export type CartTopping = {
  id: string;
  name: string;
  price: number;
};

export type CartItem = {
  key: string;
  itemId: string;
  name: string;
  image: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
  toppings: CartTopping[];
};

export type AddToCartPayload = {
  item: MenuItem;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
  toppings: CartTopping[];
};
