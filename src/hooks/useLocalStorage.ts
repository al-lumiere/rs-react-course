import { useState, useEffect } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  prepareForStorage?: (value: T) => T,
) {
  const getList = () => {
    try {
      const city = window.localStorage.getItem(key);
      if (city === null) {
        return;
      }

      return JSON.parse(city);
    } catch {
      return initialValue;
    }
  };

  const [value, setValue] = useState<T>(() => getList() ?? initialValue);

  useEffect(() => {
    const storedValue = prepareForStorage ? prepareForStorage(value) : value;
    window.localStorage.setItem(key, JSON.stringify(storedValue));
  }, [key, value, prepareForStorage]);

  return [value, setValue] as const;
}
