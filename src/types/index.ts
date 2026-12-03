export type ProductCategory =
  | 'Sneakers'
  | 'Hoodie'
  | 'Jacket'
  | 'Sweater'
  | 'Pakaian'
  | string;

export type PageRoute = '/' | '/login' | '/wishlist' | '/cart';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  brand?: string;
  priceUSD: number;
  image: string;
  originalImage?: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  description: string;
  badge?: string;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: CartItem[];
  totalUSD: number;
  shippingAddress: string;
  status: string;
}

export type Currency = 'USD' | 'IDR' | 'EUR';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rate: number; // multiplied by USD
  format: (amount: number) => string;
}
