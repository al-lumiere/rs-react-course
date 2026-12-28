import classNames from 'classnames/bind';
import styles from './ProductGrid.module.css';
import { CategoryBar } from '../CategoryBar/CategoryBar';
import { ProductCard } from '../ProductCard/ProductCard';
import type { Product } from '../../types';
import { useShopStore } from '../../store/useShopStore';

const cx = classNames.bind(styles);

type ProductGridProps = {
  items: Product[];
  selectedCategory?: string;
  onCategoryChange: (category?: string) => void;
};

export function ProductGrid({ items, selectedCategory, onCategoryChange }: ProductGridProps) {
  const categories = [...new Set(items.map((item) => item.category))];
  const addToCart = useShopStore((state) => state.addToCart);

  const filteredProducts = selectedCategory
    ? items.filter((item) => item.category === selectedCategory)
    : items;

  return (
    <section className={cx('product-grid')} aria-labelledby="shop-heading">
      <div className={cx('product-grid__intro')}>
        <h1 id="shop-heading">
          Shop all <sup>{filteredProducts.length}</sup>
        </h1>
        <CategoryBar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />
      </div>
      <ul className={cx('product-grid__list')}>
        {filteredProducts.map((item) => {
          return <ProductCard key={item.id} item={item} onAdd={() => addToCart(item.id)} />;
        })}
      </ul>
    </section>
  );
}
