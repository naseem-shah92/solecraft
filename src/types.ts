import { Product } from './data/products';

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export type ActivePage = 'home' | 'shop' | 'product' | 'checkout' | 'journal' | 'about';
