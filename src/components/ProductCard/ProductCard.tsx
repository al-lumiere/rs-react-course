import classNames from 'classnames/bind';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import styles from './ProductCard.module.css';

const cx = classNames.bind(styles);

type ProductCardProps = {
  item: Product;
  onAdd: () => void;
};

export function ProductCard({ item, onAdd }: ProductCardProps) {
  return (
    <li className={cx('product-card')}>
      <div className={cx('product-card__media')}>
        <img className={cx('product-card__photo')} src={item.image} alt="" />
        <button
          className={cx('product-card__add')}
          type="button"
          aria-label={`Add ${item.title} to bag`}
          onClick={onAdd}
        >
          +
        </button>
      </div>
      <div className={cx('product-card__details')}>
        <h2>{item.title}</h2>
        <p className={cx('product-card__price')}>{formatPrice(item.price)}</p>
        <p className={cx('product-card__category')}>{item.category}</p>
      </div>
    </li>
  );
}
