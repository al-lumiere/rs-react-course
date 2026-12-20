import { createFileRoute } from '@tanstack/react-router';
import { fetchCharacterById } from '../api/characters';
import { CharacterDetails } from '../components/CharacterDetails/CharacterDetails';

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
      <CharacterDetails character={loaderData} variant={'details'} />
    </div>
  );
}
