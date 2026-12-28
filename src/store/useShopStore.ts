import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { fetchProducts } from '../api/products';
import type { Product, CartItem, RequestStatus } from '../types';

type ShopStore = {
  products: Product[];
  cart: CartItem[];
  status: RequestStatus;
  error: string | null;
  loadProducts: () => Promise<void>;
  addToCart: (id: CartItem['id']) => void;
  increaseQuantity: (id: CartItem['id']) => void;
  decreaseQuantity: (id: CartItem['id']) => void;
  removeFromCart: (id: CartItem['id']) => void;
};

const MIN_QUANTITY = 1;

export const useShopStore = create<ShopStore>()(
  persist(
    (set) => ({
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

      addToCart: (id) =>
        set((state) => {
          const hasItem = state.cart.some((item) => item.id === id);

          if (hasItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }

          const foundProduct = state.products.find((product) => product.id === id);
          if (!foundProduct) return state;

          return {
            cart: [...state.cart, { id, quantity: 1, title: foundProduct.title }],
          };
        }),

      increaseQuantity: (id) =>
        set((state) => {
          return {
            cart: state.cart.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          };
        }),

      decreaseQuantity: (id) =>
        set((state) => {
          return {
            cart: state.cart.map((item) =>
              item.id === id && item.quantity > MIN_QUANTITY
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            ),
          };
        }),

      removeFromCart: (id) =>
        set((state) => {
          return {
            cart: state.cart.filter((item) => item.id !== id),
          };
        }),
    }),
    {
      name: 'forme-cart',
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
