import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { it, expect, vi, beforeEach } from 'vitest';
import { CitySearch } from './CitySearch';

const mockJson = (data: unknown, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(data) } as Response);

beforeEach(() => {
  vi.restoreAllMocks();
});

it('Успешный поиск в F и проверка загрузки', async () => {
  const user = userEvent.setup();
  let resolveGeo!: (res: Response) => void;

  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockReturnValueOnce(
      new Promise((r) => {
        resolveGeo = r;
      }),
    )
    .mockReturnValueOnce(mockJson({ current: { temperature_2m: 68 } }))
    .mockReturnValueOnce(mockJson({ current: { temperature_2m: 59 } }));

  render(<CitySearch onAddCity={() => {}} />);
  await user.type(screen.getByLabelText(/search a city/iu), 'London');
  await user.click(screen.getByRole('button', { name: '°F' }));
  await user.click(screen.getByRole('button', { name: /search/iu }));

  expect(screen.getByText(/loading weather/iu)).toBeInTheDocument();
  resolveGeo(
    await mockJson({
      results: [
        {
          id: 1,
          name: 'London',
          country: 'UK',
          latitude: 51.5,
          longitude: -0.1,
        },
        {
          id: 2,
          name: 'London',
          country: 'Canada',
          latitude: 42.9,
          longitude: -81.2,
        },
      ],
    }),
  );

  expect(await screen.findByText('London, UK')).toBeInTheDocument();
  expect(screen.getByText('London, Canada')).toBeInTheDocument();
  expect(screen.getByText('68 °F')).toBeInTheDocument();
  expect(screen.getByText('59 °F')).toBeInTheDocument();
  expect(String(fetchMock.mock.calls[1][0])).toContain('temperature_unit=fahrenheit');
});

it('Пустой результат геокодинга', async () => {
  const user = userEvent.setup();
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockReturnValueOnce(mockJson({ results: [] }));

  render(<CitySearch onAddCity={() => {}} />);
  await user.type(screen.getByLabelText(/search a city/iu), 'Nowhere');
  await user.click(screen.getByRole('button', { name: /search/iu }));
  expect(await screen.findByText(/no cities found/iu)).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('Один из запросов завершился ошибкой', async () => {
  const user = userEvent.setup();
  vi.spyOn(globalThis, 'fetch')
    .mockReturnValueOnce(
      mockJson({
        results: [
          {
            id: 1,
            name: 'Paris',
            country: 'France',
            latitude: 48.8,
            longitude: 2.3,
          },
          {
            id: 2,
            name: 'Paris',
            country: 'USA',
            latitude: 33.6,
            longitude: -95.5,
          },
        ],
      }),
    )
    .mockReturnValueOnce(mockJson({ current: { temperature_2m: 20 } }))
    .mockReturnValueOnce(mockJson({}, false));

  render(<CitySearch onAddCity={() => {}} />);
  const searchBtn = screen.getByRole('button', { name: /search/iu });

  await user.type(screen.getByLabelText(/search a city/iu), 'Paris');
  await user.click(searchBtn);

  expect(await screen.findByText(/couldn’t load the weather/iu)).toBeInTheDocument();
  expect(searchBtn).toBeEnabled();
});
