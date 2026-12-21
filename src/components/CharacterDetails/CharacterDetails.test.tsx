import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CharacterDetails } from './CharacterDetails';
import { createMemoryHistory, createRouter, RouterContextProvider } from '@tanstack/react-router';
import { routeTree } from '../../routeTree.gen';
import type { Character } from '../../api/characters';

const memoryHistory = createMemoryHistory({
  initialEntries: ['/characters'],
});

const router = createRouter({ routeTree, history: memoryHistory });

describe('CharacterDetails', () => {
  it('Заголовок «Загрузка карточки…»', () => {
    render(
      <RouterContextProvider router={router}>
        <CharacterDetails variant={'loading'} />
      </RouterContextProvider>,
    );

    expect(screen.queryByRole('heading', { name: 'Загрузка карточки…' })).toBeInTheDocument();
  });

  it('Имя, вид и статус персонажа', () => {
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

    render(
      <RouterContextProvider router={router}>
        <CharacterDetails variant={'details'} character={mockCharacter} />
      </RouterContextProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Rick' })).toBeInTheDocument();
    expect(screen.getByText('Вид — Human')).toBeInTheDocument();
    expect(screen.getByText('Статус — Alive')).toBeInTheDocument();
  });
});
