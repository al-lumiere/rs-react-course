import { Fragment } from 'react';
import { Link } from '@tanstack/react-router';
import styles from './Pagination.module.css';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

function getNearbyPages(currentPage: number, totalPages: number): number[] {
  let startPage = currentPage - 1;
  if (startPage < 1) {
    startPage = 1;
  } else if (startPage + 2 > totalPages) {
    startPage = Math.max(1, totalPages - 2);
  }

  return Array.from({ length: Math.min(3, totalPages) }, (_, index) => startPage + index);
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const visiblePages = [...new Set([1, ...getNearbyPages(currentPage, totalPages), totalPages])];

  if (totalPages === 0) return null;

  return (
    <nav className={styles.pagination} aria-label="Пагинация">
      <Link
        className={styles.paginationItem}
        to="/characters"
        search={(previous) => ({
          ...previous,
          page: Math.max(1, currentPage - 1),
        })}
        disabled={currentPage === 1}
      >
        Назад
      </Link>
      {visiblePages.map((page, index) => (
        <Fragment key={page}>
          {index > 0 && page - visiblePages[index - 1] > 1 ? (
            <span className={styles.paginationEllipsis}>...</span>
          ) : (
            ''
          )}
          <Link
            className={`${styles.paginationItem} ${styles.paginationPage}`}
            to={'/characters'}
            aria-label={`Страница ${page}`}
            search={(previous) => ({ ...previous, page })}
          >
            {page}
          </Link>
        </Fragment>
      ))}
      <Link
        className={styles.paginationItem}
        to="/characters"
        search={(previous) => ({
          ...previous,
          page: Math.min(totalPages, currentPage + 1),
        })}
        disabled={currentPage >= totalPages}
      >
        Далее
      </Link>
    </nav>
  );
}
