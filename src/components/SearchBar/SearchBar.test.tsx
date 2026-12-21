import { useNavigate } from '@tanstack/react-router';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi, afterEach, beforeEach } from 'vitest';
import { SearchBar } from './SearchBar';

vi.mock('@tanstack/react-router');

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
});

const navigateMock = vi.fn();

vi.mocked(useNavigate).mockReturnValue(navigateMock);

afterEach(() => {
  vi.useRealTimers();
});

describe('SearchBar', () => {
  it('Поиск запускается через 400 мс после ввода', () => {
    render(<SearchBar name={''} />);

    const input = screen.getByRole('searchbox');

    fireEvent.change(input, {
      target: { value: 'Rick' },
    });

    expect(navigateMock).not.toHaveBeenCalled();

    vi.advanceTimersByTime(400);

    expect(navigateMock).toHaveBeenCalledTimes(1);
  });

  it('Нажатие Enter запускает поиск сразу', () => {
    render(<SearchBar name={''} />);

    const input = screen.getByRole('searchbox');

    fireEvent.change(input, {
      target: { value: 'Rick' },
    });

    expect(navigateMock).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: 'Enter' });

    expect(navigateMock).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(400);

    expect(navigateMock).toHaveBeenCalledTimes(1);
  });
});
