import { useState } from 'react';
import type { SubmitEvent } from 'react';
import SearchIcon from '../../../assets/search.svg';
import type { Unit } from '../../../types';
import styles from './SearchInput.module.css';

type SearchInputProps = {
  loading: boolean;
  handleSearch: (city: string, units: Unit) => void;
};

export function SearchInput({ handleSearch, loading }: SearchInputProps) {
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState<Unit>('C');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (value.trim().length === 0) {
      return;
    }
    handleSearch(value, unit);
  }

  return (
    <form className={styles.search} onSubmit={handleSubmit}>
      <img className={styles.searchIcon} src={SearchIcon} alt="" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search a city..."
        aria-label="Search a city"
      />
      <fieldset className={styles.unitSelector} aria-label="Temperature unit">
        <button
          type="button"
          className={unit === 'C' ? styles.active : ''}
          onClick={() => setUnit('C')}
          aria-pressed={unit === 'C'}
        >
          °C
        </button>
        <button
          type="button"
          className={unit === 'F' ? styles.active : ''}
          onClick={() => setUnit('F')}
          aria-pressed={unit === 'F'}
        >
          °F
        </button>
      </fieldset>
      <button type="submit" disabled={loading}>
        Search
      </button>
    </form>
  );
}
