import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/characters')({
  component: Index,
});

function Index() {
  return (
    <div className="p-2">
      <h3>Каталог персонажей</h3>
    </div>
  );
}
