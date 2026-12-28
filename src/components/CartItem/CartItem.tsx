import classNames from 'classnames/bind';
import { formatPrice } from '../../utils/formatPrice';
import type { Product } from '../../types';
import styles from './CartItem.module.css';

const cx = classNames.bind(styles);

type CartItemProps = {
  product: Product;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export function CartItem({ product, quantity, onDecrease, onIncrease, onRemove }: CartItemProps) {
  return (
    <li className={cx('cart-item')}>
      <img className={cx('cart-item__photo')} src={product.image} alt="" />
      <div className={cx('cart-item__details')}>
        <h2>{product.title}</h2>
        <p className={cx('cart-item__price')}>{formatPrice(product.price * quantity)}</p>
        <p className={cx('cart-item__each')}>{formatPrice(product.price)} each</p>
        <fieldset
          className={cx('cart-item__quantity')}

          aria-label={`Quantity for ${product.title}`}
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={onDecrease}
            disabled={quantity === 1}
          >
            -
          </button>
          <span>{quantity}</span>
          <button type="button" aria-label="Increase quantity" onClick={onIncrease}>
            +
          </button>
        </fieldset>
        <button
          className={cx('cart-item__remove')}
          type="button"
          aria-label={`Remove ${product.title}`}
          onClick={onRemove}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
