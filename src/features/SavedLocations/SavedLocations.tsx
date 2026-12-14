import type { SavedLocation, RefreshResult } from '../../types';
import { WeatherCard } from './WeatherCard/WeatherCard';
import styles from './SavedLocations.module.css';

type SavedLocationsProps = {
  savedLocations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
  onRefreshResult: (id: string, result: RefreshResult) => void;
};

export function SavedLocations({
  savedLocations,
  onRemove,
  onRefresh,
  onRefreshResult,
}: SavedLocationsProps) {
  return (
    <section className={styles.citiesSection} aria-labelledby="cities-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>Around the world</p>
          <h2 id="cities-title">Your cities</h2>
        </div>
        <p>{savedLocations.length} places</p>
      </div>
      <div className={styles.citiesGrid}>
        {savedLocations.map((location) => (
          <WeatherCard
            key={location.id}
            location={location}
            onRefresh={onRefresh}
            onRemove={onRemove}
            onRefreshResult={onRefreshResult}
          />
        ))}
      </div>
    </section>
  );
}
