import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const memoryHistory = createMemoryHistory({
  initialEntries: ['/characters'],
});

const router = createRouter({ routeTree, history: memoryHistory });

describe('Routing', () => {
  it('Показывает главный заголовок на странице каталога', async () => {
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Каталог персонажей' })).toBeInTheDocument();
  });
});
