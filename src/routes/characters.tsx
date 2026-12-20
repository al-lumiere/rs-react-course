import { createFileRoute, useLocation } from '@tanstack/react-router';
import { fetchCharacters } from '../api/characters';
import { CharacterList } from '../components/CharacterList/CharacterList';
import { Pagination } from '../components/Pagination/Pagination';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { z } from 'zod';
import styles from '../styles/characters.module.css';

const searchSchema = z.object({
  page: z.number().int().positive().default(1),
  name: z.string().default(''),
});

export const Route = createFileRoute('/characters')({
  validateSearch: searchSchema,
  component: Index,
  loaderDeps: ({ search }) => ({
    page: search.page,
    name: search.name,
  }),

  loader: ({ deps, abortController }) => {
    return fetchCharacters(deps.page, deps.name, abortController.signal);
  },
});

function Index() {
  const loaderData = Route.useLoaderData();
  const { page } = Route.useSearch();
  const name = useLocation({
    select: (location) => location.search.name ?? '',
  });

  return (
    <div className={styles.catalog}>
      <h1>Каталог персонажей</h1>
      <div className={styles.catalogLayout}>
        <div className={styles.catalogResults}>
          <SearchBar name={name} />
          {loaderData.results.length === 0 ? (
            <p>Персонажи не найдены</p>
          ) : (
            <>
              <CharacterList characters={loaderData.results} />
              <Pagination currentPage={page} totalPages={loaderData.info.pages} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
