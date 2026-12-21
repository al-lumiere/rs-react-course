import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

interface SavedLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

const mockLocations: SavedLocation[] = [
  { id: 1, name: 'Tel Aviv', latitude: 32.0853, longitude: 34.7818 },
  { id: 2, name: 'London', latitude: 51.5072, longitude: -0.1276 },
];

describe('useLocalStorage', () => {
  const STORAGE_KEY = 'saved_locations';

  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('Возвращает initial value когда localStorage пуст', () => {
    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>(STORAGE_KEY, mockLocations),
    );
    expect(result.current[0]).toEqual(mockLocations);
  });

  it('Загружает массив локаций из localStorage при монтировании', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockLocations));
    const { result } = renderHook(() => useLocalStorage<SavedLocation[]>(STORAGE_KEY, []));
    expect(result.current[0]).toEqual(mockLocations);
    expect(result.current[0]).toHaveLength(2);
  });

  it('Добавляет новую локацию и сохраняет обновленный массив в localStorage', () => {
    const { result } = renderHook(() => useLocalStorage<SavedLocation[]>(STORAGE_KEY, []));

    act(() => {
      result.current[1]((prev) => [...prev, mockLocations[0]]);
    });

    expect(result.current[0]).toEqual([mockLocations[0]]);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')).toEqual([mockLocations[0]]);
  });
});
