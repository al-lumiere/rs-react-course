import { Link } from '@tanstack/react-router';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.siteHeader}>
      <p className={styles.brand}>Каталог персонажей</p>
      <nav className={styles.siteNav} aria-label="Основная навигация">
        <Link to={'/characters'}>Каталог</Link>
        <Link to={'/about'}>О проекте</Link>
      </nav>
    </header>
  );
}
