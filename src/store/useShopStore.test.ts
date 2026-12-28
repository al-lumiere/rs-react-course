import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useShopStore } from './useShopStore';
import { fetchProducts } from '../api/products';
import type { Product } from '../types';

vi.mock('../api/products', () => ({
  fetchProducts: vi.fn(),
}));

const mockedFetchProducts = vi.mocked(fetchProducts);

const productsFixture: Product[] = [
  {
    id: 1,
    title: 'Backpack',
    price: 109.95,
    description: 'Everyday backpack',
    category: 'bags',
    image: '/backpack.jpg',
  },
  {
    id: 2,
    title: 'T-shirt',
    price: 22.3,
    description: 'Cotton t-shirt',
    category: 'apparel',
    image: '/tshirt.jpg',
  },
];

const CART_STORAGE_KEY = 'forme-cart';
const MISSING_PRODUCT_ID = 999;

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  useShopStore.setState({
    products: [],
    cart: [],
    status: 'idle',
    error: null,
  });
});

describe('useShopStore loadProducts', () => {
  it('sets loading, then populates products and sets success', async () => {
    mockedFetchProducts.mockResolvedValueOnce(productsFixture);

    const promise = useShopStore.getState().loadProducts();
    expect(useShopStore.getState().status).toBe('loading');
    expect(useShopStore.getState().error).toBeNull();

    await promise;

    expect(useShopStore.getState()).toMatchObject({
      products: productsFixture,
      status: 'success',
      error: null,
    });
  });

  it('stores Error.message and sets error status on failure', async () => {
    mockedFetchProducts.mockRejectedValueOnce(new Error('Network down'));

    await useShopStore.getState().loadProducts();

    expect(useShopStore.getState().status).toBe('error');
    expect(useShopStore.getState().error).toBe('Network down');
  });

  it('uses fallback error message for non-Error rejections', async () => {
    mockedFetchProducts.mockRejectedValueOnce('unexpected');

    await useShopStore.getState().loadProducts();

    expect(useShopStore.getState().status).toBe('error');
    expect(useShopStore.getState().error).toBe('Failed to load products');
  });
});

describe('useShopStore addToCart', () => {
  it('does nothing when adding product id missing from products', () => {
    useShopStore.getState().addToCart(MISSING_PRODUCT_ID);
    expect(useShopStore.getState().cart).toEqual([]);
  });

  it('adds product from products with quantity 1 and title', () => {
    useShopStore.setState({ products: productsFixture });

    useShopStore.getState().addToCart(1);

    expect(useShopStore.getState().cart).toEqual([{ id: 1, quantity: 1, title: 'Backpack' }]);
  });

  it('increments quantity in addToCart if item is already in cart', () => {
    useShopStore.setState({
      products: productsFixture,
      cart: [{ id: 1, quantity: 1, title: 'Backpack' }],
    });

    useShopStore.getState().addToCart(1);

    expect(useShopStore.getState().cart).toEqual([{ id: 1, quantity: 2, title: 'Backpack' }]);
  });
});

describe('useShopStore quantities', () => {
  it('increaseQuantity increments only target item', () => {
    useShopStore.setState({
      cart: [
        { id: 1, quantity: 1, title: 'Backpack' },
        { id: 2, quantity: 2, title: 'T-shirt' },
      ],
    });

    useShopStore.getState().increaseQuantity(1);

    expect(useShopStore.getState().cart).toEqual([
      { id: 1, quantity: 2, title: 'Backpack' },
      { id: 2, quantity: 2, title: 'T-shirt' },
    ]);
  });

  it('decreaseQuantity decrements above MIN_QUANTITY (1) and clamps at 1', () => {
    useShopStore.setState({
      cart: [
        { id: 1, quantity: 2, title: 'Backpack' },
        { id: 2, quantity: 1, title: 'T-shirt' },
      ],
    });

    useShopStore.getState().decreaseQuantity(1);
    useShopStore.getState().decreaseQuantity(2);

    expect(useShopStore.getState().cart).toEqual([
      { id: 1, quantity: 1, title: 'Backpack' },
      { id: 2, quantity: 1, title: 'T-shirt' },
    ]);
  });
});

describe('useShopStore removal and persistence', () => {
  it('removeFromCart removes only target item', () => {
    useShopStore.setState({
      cart: [
        { id: 1, quantity: 1, title: 'Backpack' },
        { id: 2, quantity: 1, title: 'T-shirt' },
      ],
    });

    useShopStore.getState().removeFromCart(1);

    expect(useShopStore.getState().cart).toEqual([{ id: 2, quantity: 1, title: 'T-shirt' }]);
  });

  it('persists only cart under forme-cart in localStorage', () => {
    useShopStore.setState({ products: productsFixture });
    useShopStore.getState().addToCart(1);

    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) throw new Error('Cart was not persisted');

    const parsed: unknown = JSON.parse(raw);

    expect(parsed).toHaveProperty('state', {
      cart: [{ id: 1, quantity: 1, title: 'Backpack' }],
    });
  });
});
