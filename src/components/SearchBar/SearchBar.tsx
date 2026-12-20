import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import styles from './SearchBar.module.css';

type SearchBarProps = {
  name: string;
};

export function SearchBar({ name }: SearchBarProps) {
  const [value, setValue] = useState(name);
  const [lastSyncedName, setlastSyncedName] = useState(name);
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applySearch = useCallback(
    (searchName: string) => {
      navigate({
        to: '/characters',
        search: {
          page: 1,
          name: searchName,
        },
      });
    },
    [navigate],
  );

  useEffect(() => {
    if (value === name) return;
    timerRef.current = setTimeout(() => {
      applySearch(value);
      timerRef.current = null;
    }, 400);
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [value, name, applySearch]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || timerRef.current === null) return;
    clearTimeout(timerRef.current);
    timerRef.current = null;
    applySearch(value);
  };

  if (name !== lastSyncedName) {
    setlastSyncedName(name);
    setValue(name);
  }

  return (
    <input
      className={styles.searchBar}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onKeyDown={handleKeyDown}
      type="search"
      aria-label="Поиск по имени"
      placeholder="Поиск по имени"
    />
  );
}
