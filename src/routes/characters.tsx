import { createFileRoute } from '@tanstack/react-router';
import { fetchCharacters } from '../api/characters';
import { z } from 'zod';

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
  const { page, name } = Route.useSearch();
  const loaderData = Route.useLoaderData();

  return (
    <div className="p-2">
      <h3>Каталог персонажей</h3>
      <p>
        {' '}
        Page {page}, name: {name}
      </p>
      <p>Имя нового персонажа {loaderData.results[0]?.name}</p>
      <p>Имя нового персонажа {loaderData.info.pages}</p>
    </div>
  );
}
