import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
function mockJson(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('Показывает главный заголовок и счётчик пустого списка', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /see how it\s*feels\./iu })).toBeInTheDocument();
    expect(screen.getByText('0 places')).toBeInTheDocument();
  });

  it('Находит город, добавляет его в сохранённые и обновляет погоду в карточке', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        mockJson({
          results: [
            {
              id: 2643743,
              name: 'London',
              country: 'United Kingdom',
              latitude: 51.50853,
              longitude: -0.12574,
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        mockJson({
          current: {
            temperature_2m: 8,
            weather_code: 0,
          },
        }),
      )
      .mockResolvedValueOnce(mockJson({ current: { temperature_2m: 14, weather_code: 3 } }));

    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox'), 'London');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    await user.click(await screen.findByRole('button', { name: 'Add City' }));
    await user.click(screen.getByRole('button', { name: 'Refresh London' }));

    expect(screen.getByText('1 places')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(await screen.findByText('Overcast')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('Сохраняет введённый город и восстанавливает список после ошибки', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox'), 'London');
    await user.click(screen.getByRole('button', { name: 'Test error' }));

    expect(screen.getByText('Something went wrong.')).toBeInTheDocument();

    expect(screen.getByRole('textbox', { name: 'Search a city' })).toHaveValue('London');
    await user.click(screen.getByRole('button', { name: 'Reset demo' }));
    expect(screen.getByRole('heading', { name: 'Your cities' })).toBeInTheDocument();
  });
});
