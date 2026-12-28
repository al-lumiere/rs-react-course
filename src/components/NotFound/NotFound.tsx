import classNames from 'classnames/bind';
import { Link } from '@tanstack/react-router';
import styles from './NotFound.module.css';

const cx = classNames.bind(styles);

export function NotFound() {
  return (
    <section className={cx('not-found')}>
      <span className={cx('not-found__code')}>404</span>
      <h1 className={cx('not-found__title')}>Page not found</h1>
      <p className={cx('not-found__description')}>The page you’re looking for doesn’t exist.</p>
      <Link className={cx('not-found__link')} to="/catalog">
        Back to shop
      </Link>
    </section>
  );
}
