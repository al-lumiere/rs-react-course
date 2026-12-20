import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fetchCharacters } from '../api/characters';

const memoryHistory = createMemoryHistory({
  initialEntries: ['/characters'],
});

const router = createRouter({ routeTree, history: memoryHistory });

vi.mock('../api/characters');

vi.mocked(fetchCharacters).mockResolvedValue({
  info: {
    count: 0,
    pages: 0,
    next: null,
    prev: null,
  },
  results: [],
});

describe('Routing', () => {
  it('Показывает главный заголовок на странице каталога', async () => {
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Каталог персонажей' })).toBeInTheDocument();
  });
});
