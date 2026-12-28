import { create } from 'zustand';
import { fetchProducts } from '../api/products';
import type { Product, CartItem, RequestStatus } from '../types';

type ShopStore = {
  products: Product[];
  cart: CartItem[];
  status: RequestStatus;
  error: string | null;
  loadProducts: () => Promise<void>;
};

export const useShopStore = create<ShopStore>()((set) => ({
  products: [],
  cart: [],
  status: 'idle',
  error: null,

  loadProducts: async () => {
    set({ status: 'loading', error: null });

    try {
      const products = await fetchProducts();
      set({ products, status: 'success' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load products';
      set({ status: 'error', error: message });
    }
  },
}));
