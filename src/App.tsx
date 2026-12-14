/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { CitySearch } from './features/CitySearch/CitySearch';
import { WeatherCardView } from './features/SavedLocations/WeatherCard/WeatherCard';
import type { SavedLocation, WeatherCardData } from './types';
import { getBackgroundTemp } from './utils/getBackgroundTemp';
import styles from './App.module.css';

export function App() {
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);

  function handleAddCity(location: SavedLocation) {
    setSavedLocations((previous) => {
      if (previous.some((city) => city.id === location.id)) {
        return previous;
      }

      return [...previous, location];
    });
  }

  return (
    <div className={styles.app}>
      <Header />
      <main>
        <section className={styles.searchSection}>
          <p className={styles.searchDesc}>Your weather, in color</p>
          <h1>
            <span>See how it</span>
            <em>feels.</em>
          </h1>
          <p className={styles.searchIntro}>Find your city. Feel the temperature in color.</p>
          <CitySearch
            onAddCity={handleAddCity}
            savedCityIds={savedLocations.map((city) => city.id)}
          />
        </section>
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
                  onRemove={() => {}}
                />
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
