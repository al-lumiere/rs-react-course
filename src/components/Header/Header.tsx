import classNames from 'classnames/bind';
import styles from './Header.module.css';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { useShopStore } from '../../store/useShopStore';

const cx = classNames.bind(styles);

export function Header() {
  const cart = useShopStore((state) => state.cart);
  const sum = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={cx('forme-header')}>
      <p className={cx('forme-header__wordmark')} aria-label="forme">
        forme<sup aria-hidden="true">®</sup>
      </p>
      <div className={cx('forme-header__actions')}>
        <ThemeToggle />
        <Link className={cx('forme-header__cart')} to="/cart">
          <span className={cx('cart-icon')} aria-hidden="true" />
          Your bag
          <span className={cx('forme-header__badge')} aria-label={`${sum} items`}>
            {sum}
          </span>
        </Link>
      </div>
    </header>
  );
}
