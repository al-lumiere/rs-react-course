import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/catalog')({
  component: CatalogPage,
});

function CatalogPage() {
  return (
    <div>
      <h1>О проекте</h1>
    </div>
  );
}
