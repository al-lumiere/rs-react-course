import { Link } from '@tanstack/react-router';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.notFound}>
      <p className={styles.notFoundCode}>404</p>
      <h1>Страница не найдена</h1>
      <Link className={styles.notFoundReturn} to={'/characters'}>
        Вернуться в каталог
      </Link>
    </section>
  );
}
