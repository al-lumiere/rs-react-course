import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('Поиск кнопкой: вызывает handleSearch один раз с городом и единицей измерения', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    render(<SearchInput loading={false} handleSearch={handleSearch} />);

    const input = screen.getByRole('textbox');
    const fahrenheitBtn = screen.getByRole('button', { name: '°F' });
    const searchBtn = screen.getByRole('button', { name: 'Search' });

    await user.type(input, 'Berlin');
    await user.click(fahrenheitBtn);
    await user.click(searchBtn);

    expect(handleSearch).toHaveBeenCalledTimes(1);
    expect(handleSearch).toHaveBeenCalledWith('Berlin', 'F');
  });

  it('Поиск по Enter: отправляет форму со значением по умолчанию (°C)', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    render(<SearchInput handleSearch={handleSearch} loading={false} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'Riga{Enter}');

    expect(handleSearch).toHaveBeenCalledTimes(1);
    expect(handleSearch).toHaveBeenCalledWith('Riga', 'C');
  });
});

describe('SearchInput', () => {
  it('Пустой ввод: не вызывает handleSearch при пустом поле или пробелах', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    render(<SearchInput handleSearch={handleSearch} loading={false} />);

    const input = screen.getByRole('textbox');
    const searchBtn = screen.getByRole('button', { name: 'Search' });

    await user.click(searchBtn);
    expect(handleSearch).not.toHaveBeenCalled();

    await user.type(input, '   ');
    await user.click(searchBtn);
    expect(handleSearch).not.toHaveBeenCalled();
  });

  it('Загрузка: блокирует кнопку Search при loading={true}', () => {
    render(<SearchInput handleSearch={vi.fn()} loading={true} />);

    const searchBtn = screen.getByRole('button', { name: 'Search' });

    expect(searchBtn).toBeDisabled();
  });
});
