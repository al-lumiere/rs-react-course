import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>°</span>
        <span>Degree</span>
      </div>
      <div className={styles.liveStatus}>
        <i />
        Live weather
      </div>
    </header>
  );
}
