import classNames from 'classnames/bind';
import styles from './CartItem.module.css';
import type { Product } from '../../types';

const cx = classNames.bind(styles);

type CartItemProps = {
  product: Product;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export function CartItem({ product, quantity, onDecrease, onIncrease, onRemove }: CartItemProps) {
  const totalPrice = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.round((product.price * quantity + Number.EPSILON) * 100) / 100);

  const eachPrice = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(product.price);

  return (
    <li className={cx('cart-item')}>
      <img className={cx('cart-item__photo')} src={product.image} alt="" />
      <div className={cx('cart-item__details')}>
        <h2>{product.title}</h2>
        <p className={cx('cart-item__price')}>${totalPrice}</p>
        <p className={cx('cart-item__each')}>${eachPrice} each</p>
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
