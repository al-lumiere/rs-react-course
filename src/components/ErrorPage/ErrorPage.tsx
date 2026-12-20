import { Link, useRouter } from '@tanstack/react-router';
import styles from './ErrorPage.module.css';

type ErrorPageProps = {
  variant: 'notFound' | 'error';
};

export function ErrorPage({ variant }: ErrorPageProps) {
  const router = useRouter();

  return (
    <section className={styles.notFound}>
      {variant === 'notFound' ? (
        <>
          <p className={styles.notFoundCode}>404</p>
          <h1>Страница не найдена</h1>
          <Link className={styles.notFoundReturn} to={'/characters'}>
            Вернуться в каталог
          </Link>
        </>
      ) : (
        <>
          <h1>Не удалось загрузить данные</h1>
          <Link className={styles.notFoundReturn} to={'/characters'}>
            Вернуться в каталог
          </Link>
          <button
            className={styles.notFoundReturn}
            type="button"
            onClick={() => router.invalidate()}
          >
            Повторить
          </button>
        </>
      )}
    </section>
  );
}
