import styles from './Header.module.css';

type HeaderProps = {
  current?: 'catalog' | 'about';
};

export function Header({ current }: HeaderProps) {
  return (
    <header className={styles.siteHeader}>
      <p className={styles.brand}>Каталог персонажей</p>
      <nav className={styles.siteNav} aria-label="Основная навигация">
        <span aria-current={current === 'catalog' ? 'page' : undefined}>Каталог</span>
        <span aria-current={current === 'about' ? 'page' : undefined}>About</span>
      </nav>
    </header>
  );
}
