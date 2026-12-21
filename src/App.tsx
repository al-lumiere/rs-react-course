/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { useCallback } from 'react';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { CitySearch } from './features/CitySearch/CitySearch';
import { SavedLocations } from './features/SavedLocations/SavedLocations';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { ErrorBoundaryDemo } from './components/ErrorBoundary/ErrorBoundaryDemo';
import type { SavedLocation, RefreshResult } from './types';
import styles from './App.module.css';

function prepareSavedLocations(locations: SavedLocation[]): SavedLocation[] {
  return locations.map((city) => (city.status === 'loading' ? { ...city, status: 'idle' } : city));
}

export function App() {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
    prepareSavedLocations,
  );

  function handleAddCity(location: SavedLocation) {
    setSavedLocations((previous) => {
      if (previous.some((city) => city.id === location.id)) {
        return previous;
      }

      return [...previous, location];
    });
  }

  function handleRemoveCity(id: string) {
    setSavedLocations((previous) => previous.filter((city) => city.id !== id));
  }

  function handleRefreshCity(id: string) {
    setSavedLocations((previous) =>
      previous.map<SavedLocation>((city) =>
        city.id === id ? { ...city, status: 'loading', error: undefined } : city,
      ),
    );
  }

  const handleRefreshResult = useCallback(
    (id: string, result: RefreshResult) => {
      setSavedLocations((previous) =>
        previous.map<SavedLocation>((city) =>
          city.id === id && city.status === 'loading' ? { ...city, ...result } : city,
        ),
      );
    },
    [setSavedLocations],
  );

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
        <ErrorBoundary>
          <SavedLocations
            savedLocations={savedLocations}
            onRemove={handleRemoveCity}
            onRefresh={handleRefreshCity}
            onRefreshResult={handleRefreshResult}
          />
          <ErrorBoundaryDemo />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
