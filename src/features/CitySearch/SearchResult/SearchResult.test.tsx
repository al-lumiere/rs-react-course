import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchResult } from './SearchResult';

describe('SearchResult', () => {
  it('Отображение результата поиска', () => {
    const handleAddCity = vi.fn();

    render(
      <SearchResult
        cityName={'Milano'}
        countryName={'Italy'}
        degree={8}
        unit={'C'}
        backgroundTemp={'warm'}
        handleAddCity={handleAddCity}
        isAdded={false}
      />,
    );

    const location = screen.getByText('Milano, Italy');
    const weather = screen.getByText('8 °C');

    expect(location).toBeInTheDocument();
    expect(weather).toBeInTheDocument();
  });
});

describe('SearchResult', () => {
  it('Кнопка Add City: добавление города', async () => {
    const user = userEvent.setup();
    const handleAddCity = vi.fn();

    render(
      <SearchResult
        cityName={'Milano'}
        countryName={'Italy'}
        degree={8}
        unit={'C'}
        backgroundTemp={'warm'}
        handleAddCity={handleAddCity}
        isAdded={false}
      />,
    );

    const addBtn = screen.getByRole('button', { name: 'Add City' });

    await user.click(addBtn);

    expect(handleAddCity).toHaveBeenCalledTimes(1);
  });

  it('Кнопка Add City: город уже добавлен в сохраненные', async () => {
    const user = userEvent.setup();
    const handleAddCity = vi.fn();

    render(
      <SearchResult
        cityName={'Milano'}
        countryName={'Italy'}
        degree={8}
        unit={'C'}
        backgroundTemp={'warm'}
        handleAddCity={handleAddCity}
        isAdded={true}
      />,
    );

    const addBtn = screen.getByRole('button', { name: 'Added' });

    await user.click(addBtn);

    expect(addBtn).toBeDisabled();
    expect(handleAddCity).toHaveBeenCalledTimes(0);
  });
});
