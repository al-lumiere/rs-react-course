import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchProducts } from './products';

describe('fetchProducts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns parsed products on ok response', async () => {
    const items = [
      {
        id: 1,
        title: 'Backpack',
        price: 109.95,
        description: 'Everyday backpack',
        category: 'bags',
        image: '/backpack.jpg',
      },
    ];

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(items),
      }),
    );

    await expect(fetchProducts()).resolves.toEqual(items);
  });

  it('throws on non-ok response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      }),
    );

    await expect(fetchProducts()).rejects.toThrow();
  });
});
