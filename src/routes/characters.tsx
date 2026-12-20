import { createFileRoute } from '@tanstack/react-router';
import { fetchCharacters } from '../api/characters';
import { CharacterList } from '../components/CharacterList/CharacterList';
import { Pagination } from '../components/Pagination/Pagination';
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

  loader: ({ deps }) => {
    return fetchCharacters(deps.page, deps.name);
  },
});

function Index() {
  const loaderData = Route.useLoaderData();
  const { page } = Route.useSearch();

  return (
    <div className={styles.catalog}>
      <h1>Каталог персонажей</h1>
      <div className={styles.catalogLayout}>
        <div className={styles.catalogResults}>
          <CharacterList characters={loaderData.results} />
          <Pagination currentPage={page} totalPages={loaderData.info.pages} />
        </div>
      </div>
    </div>
  );
}
