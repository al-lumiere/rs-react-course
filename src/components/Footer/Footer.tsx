import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>Weather data by Open-Meteo</span>
      <span>RS School 2026</span>
    </footer>
  );
}
