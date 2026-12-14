import type { Unit } from '../../../types';
import styles from './SearchResult.module.css';

type SearchResultProps = {
  cityName: string;
  countryName: string;
  degree: number;
  unit: Unit;
  backgroundTemp: 'freezing' | 'cold' | 'warm' | 'hot';
  handleAddCity: () => void;
  isAdded: boolean;
};

export function SearchResult({
  cityName,
  countryName,
  degree,
  unit,
  backgroundTemp,
  handleAddCity,
  isAdded,
}: SearchResultProps) {
  return (
    <div className={`${styles.searchResult} ${styles[backgroundTemp]}`}>
      <div className={styles.resultPlace}>
        <strong>
          {cityName}, {countryName}
        </strong>
      </div>
      <div className={styles.resultTemperature}>
        {degree} °{unit}
      </div>
      <button type="button" onClick={handleAddCity} disabled={isAdded}>
        {isAdded ? 'Added' : 'Add City'}
      </button>
    </div>
  );
}
