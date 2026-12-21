import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Pagination } from './Pagination';
import { createMemoryHistory, createRouter, RouterContextProvider } from '@tanstack/react-router';
import { routeTree } from '../../routeTree.gen';

const memoryHistory = createMemoryHistory({
  initialEntries: ['/characters'],
});

const router = createRouter({ routeTree, history: memoryHistory });

describe('Pagination', () => {
  it('Пагинация отсутствует', () => {
    render(<Pagination currentPage={1} totalPages={0} />);

    expect(screen.queryByRole('navigation', { name: 'Пагинация' })).not.toBeInTheDocument();
  });

  it('Отображаются все три страницы', () => {
    render(
      <RouterContextProvider router={router}>
        <Pagination currentPage={1} totalPages={3} />
      </RouterContextProvider>,
    );

    expect(screen.getByRole('link', { name: 'Страница 1' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Страница 2' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Страница 3' })).toBeInTheDocument();
  });
});
