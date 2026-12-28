import classNames from 'classnames/bind';
import { useContext } from 'react';
import { ThemeContext } from '../../ThemeContext';
import styles from './ThemeToggle.module.css';

const cx = classNames.bind(styles);

export function ThemeToggle() {
  const curTheme = useContext(ThemeContext);

  return (
    <button
      className={cx('theme-toggle')}
      type="button"
      aria-label="Switch theme"
      onClick={curTheme.toggleTheme}
    >
      <span
        className={cx('toggle-icon', curTheme.theme === 'light' ? 'icon-light' : 'icon-dark')}
        aria-hidden="true"
      />
    </button>
  );
}
