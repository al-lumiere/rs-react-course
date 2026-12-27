import classNames from 'classnames/bind';
import styles from './Header.module.css';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

const cx = classNames.bind(styles);

export function Header() {
  return (
    <header className={cx('forme-header')}>
      <p className={cx('forme-header__wordmark')} aria-label="forme">
        forme<sup aria-hidden="true">®</sup>
      </p>
      <div className={cx('forme-header__actions')}>
        {<ThemeToggle />}
        <button className={cx('forme-header__bag')} type="button" disabled>
          <span className={cx('bag-icon')} aria-hidden="true" />
          Your bag
          <span className={cx('forme-header__badge', 'empty-count')} aria-label="0 items">
            0
          </span>
        </button>
      </div>
    </header>
  );
}
