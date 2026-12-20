import { createFileRoute, notFound, rootRouteId } from '@tanstack/react-router';
import { fetchCharacterById } from '../api/characters';
import { CharacterDetails } from '../components/CharacterDetails/CharacterDetails';

export const Route = createFileRoute('/characters/$characterId')({
  component: Index,
  loader: async ({ params, abortController }) => {
    const id = Number(params.characterId);

    if (!Number.isInteger(id) || id < 1) throw notFound({ routeId: rootRouteId });

    const res = await fetchCharacterById(id, abortController.signal);

    if (res === null) throw notFound({ routeId: rootRouteId });

    return res;
  },
  pendingComponent: () => <CharacterDetails variant="loading" />,
});

function Index() {
  const loaderData = Route.useLoaderData();

  return (
    <div>
      <CharacterDetails character={loaderData} variant="details" />
    </div>
  );
}
