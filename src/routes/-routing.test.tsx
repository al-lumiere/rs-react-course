import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fetchCharacters, fetchCharacterById } from '../api/characters';
import type { Character } from '../api/characters';

vi.mock('../api/characters');

const mockCharacter: Character = {
  id: 1,
  name: 'Rick',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Female',
  origin: {
    name: '',
    url: '',
  },
  location: {
    name: '',
    url: '',
  },
  image: '',
  episode: [''],
  url: '',
  created: '',
};

vi.mocked(fetchCharacters).mockResolvedValue({
  info: {
    count: 0,
    pages: 0,
    next: null,
    prev: null,
  },
  results: [],
});

vi.mocked(fetchCharacterById).mockResolvedValue(mockCharacter);

describe('Routing', () => {
  it('Показывает главный заголовок на странице каталога', async () => {
    const memoryHistory = createMemoryHistory({
      initialEntries: ['/characters'],
    });

    const router = createRouter({ routeTree, history: memoryHistory });

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Каталог персонажей' })).toBeInTheDocument();
  });

  it('Загрузка списка персонажей и одновременно отображение карточки', async () => {
    const memoryHistory = createMemoryHistory({
      initialEntries: ['/characters/1'],
    });

    const router = createRouter({ routeTree, history: memoryHistory });

    vi.mocked(fetchCharacters).mockResolvedValue({
      info: {
        count: 1,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [mockCharacter],
    });

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Rick' })).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Rick' })).toBeInTheDocument();
  });
});
