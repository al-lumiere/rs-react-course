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
import { SavedLocations } from './features/SavedLocations/SavedLocations';
import type { SavedLocation } from './types';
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

  function handleRemoveCity(id: string) {
    setSavedLocations((previous) => previous.filter((city) => city.id !== id));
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
        <SavedLocations savedLocations={savedLocations} onRemove={handleRemoveCity} />
      </main>
      <Footer />
    </div>
  );
}
