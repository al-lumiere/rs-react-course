import classNames from 'classnames/bind';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';
import { ProductGrid } from '../components/ProductGrid/ProductGrid';
import { useShopStore } from '../store/useShopStore';
import styles from '../styles/catalog.module.css';

const cx = classNames.bind(styles);

type CatalogSearch = {
  category?: string;
};

export const Route = createFileRoute('/catalog')({
  component: CatalogPage,
  validateSearch: (search: Record<string, unknown>): CatalogSearch => {
    if (typeof search.category === 'string' && search.category.trim() !== '') {
      return { category: search.category.trim() };
    }

    return {};
  },
});

function CatalogPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();

  function handleCategoryChange(selectedCategory?: string): void {
    void navigate({
      to: '.',
      search: selectedCategory ? { category: selectedCategory } : {},
    });
  }

  const products = useShopStore((state) => state.products);
  const status = useShopStore((state) => state.status);
  const error = useShopStore((state) => state.error);
  const loadProducts = useShopStore((state) => state.loadProducts);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (status === 'idle' || status === 'loading') {
    return <p className={cx('catalog__state', 'catalog__message')}>Loading...</p>;
  }

  if (status === 'error') {
    return (
      <div className={cx('catalog__state')}>
        <p className={cx('catalog__message')}>{error}</p>
        <button className={cx('catalog__retry')} type="button" onClick={loadProducts}>
          Try again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return <p className={cx('catalog__state', 'catalog__message')}>No products found</p>;
  }

  return (
    <div className={cx('catalog')}>
      <ProductGrid
        items={products}
        onCategoryChange={handleCategoryChange}
        selectedCategory={category}
      />
    </div>
  );
}
