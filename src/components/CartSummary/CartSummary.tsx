import classNames from 'classnames/bind';
import { Link } from '@tanstack/react-router';
import styles from './CartSummary.module.css';

const cx = classNames.bind(styles);

type CartSummaryProps = {
  totalQuantity: number;
  totalPrice: number;
};

export function CartSummary({ totalQuantity, totalPrice }: CartSummaryProps) {
  const formatPrice = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(totalPrice);

  return (
    <aside className={cx('cart-summary')} aria-labelledby="summary-title">
      <h2 id="summary-title">Order summary</h2>
      <dl>
        <div className={cx('cart-summary__items')}>
          <dt>Items</dt>
          <dd>{totalQuantity}</dd>
        </div>
        <div className={cx('cart-summary__total')}>
          <dt>Total</dt>
          <dd>${formatPrice}</dd>
        </div>
      </dl>
      <Link className={cx('cart-summary__continue')} to={'/catalog'}>
        Continue shopping
      </Link>
    </aside>
  );
}
