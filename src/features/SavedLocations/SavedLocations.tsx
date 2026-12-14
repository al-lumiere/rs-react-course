import type { SavedLocation, WeatherCardData } from '../../types';
import { WeatherCardView } from './WeatherCard/WeatherCard';
import { getBackgroundTemp } from '../../utils/getBackgroundTemp';
import styles from './SavedLocations.module.css';

type SavedLocationsProps = {
  savedLocations: SavedLocation[];
  onRemove: (id: string) => void;
};

export function SavedLocations({ savedLocations, onRemove }: SavedLocationsProps) {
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
        {savedLocations.map((location) => {
          const cached = location.weather;
          if (!cached) return null;

          const unit = location.units;
          const temperature = unit === 'F' ? (cached.tempC * 9) / 5 + 32 : cached.tempC;

          const cardWeather: WeatherCardData = {
            id: location.id,
            city: location.name,
            country: location.country,
            temperature,
            unit,
            weatherCode: cached.code,
            updatedAt: cached.fetchedAt,
            backgroundTemp: getBackgroundTemp(cached.tempC, 'C'),
          };

          return (
            <WeatherCardView
              key={location.id}
              weather={cardWeather}
              refreshing={false}
              onRefresh={() => {}}
              onRemove={onRemove}
            />
          );
        })}
      </div>
    </section>
  );
}
