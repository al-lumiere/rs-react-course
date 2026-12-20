import { createFileRoute } from '@tanstack/react-router';
import { fetchCharacterById } from '../api/characters';

export const Route = createFileRoute('/characters/$characterId')({
  component: Index,
  loader: ({ params, abortController }) => {
    return fetchCharacterById(Number(params.characterId), abortController.signal);
  },
});

function Index() {
  const loaderData = Route.useLoaderData();

  return (
    <div>
      <p>{loaderData.name}</p>
    </div>
  );
}
