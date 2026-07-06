export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  createdAt: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: number;
}

export type Category = 'all' | 'electronics' | 'fashion' | 'perfumes' | 'accessories' | 'other';
