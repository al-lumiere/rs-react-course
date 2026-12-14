import { useEffect } from 'react';
import { fetchSavedWeather } from '../fetchSavedWeather';
import { getBackgroundTemp } from '../../../utils/getBackgroundTemp';
import type { RefreshResult, SavedLocation, WeatherCardData } from '../../../types';
import styles from './WeatherCard.module.css';
import reloadIcon from '../../../assets/reload.svg';
import removeIcon from '../../../assets/remove.svg';
import { getWeatherLabel } from '../../../utils/getWeatherLabel';

type SavedLocationCardProps = {
  location: SavedLocation;
  onRefresh: (id: string) => void;
  onRemove: (id: string) => void;
  onRefreshResult: (id: string, result: RefreshResult) => void;
};

export function WeatherCard({
  location,
  onRefresh,
  onRemove,
  onRefreshResult,
}: SavedLocationCardProps) {
  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();

    async function refreshWeather() {
      try {
        const weather = await fetchSavedWeather(location, controller.signal);

        if (!controller.signal.aborted) {
          onRefreshResult(location.id, { status: 'success', weather });
        }
      } catch {
        if (!controller.signal.aborted) {
          onRefreshResult(location.id, {
            status: 'error',
            error: 'Couldn’t refresh the weather. Please try again.',
          });
        }
      }
    }

    void refreshWeather();
    return () => controller.abort();
  }, [location, onRefreshResult]);

  const cached = location.weather;
  if (!cached) return null;

  const unit = location.units;
  const temperature = unit === 'F' ? (cached.tempC * 9) / 5 + 32 : cached.tempC;

  const weather: WeatherCardData = {
    id: location.id,
    city: location.name,
    country: location.country,
    temperature,
    unit,
    weatherCode: cached.code,
    updatedAt: cached.fetchedAt,
    backgroundTemp: getBackgroundTemp(cached.tempC, 'C'),
  };

  const refreshing = location.status === 'loading';
  const refreshError = location.error;
  const updatedTime = new Date(weather.updatedAt).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <article className={`${styles.weatherCard} ${styles[weather.backgroundTemp]}`}>
      <div className={styles.cardGlow} />
      <div className={styles.cardTop}>
        <div>
          <p className={styles.country}>{weather.country}</p>
          <h2>{weather.city}</h2>
        </div>
        <div className={styles.cardControls}>
          <button
            className={`${styles.refreshButton} ${refreshing ? styles.isRefreshing : ''}`}
            onClick={() => onRefresh(location.id)}
            disabled={refreshing}
            aria-label={`Refresh ${weather.city}`}
          >
            <img src={reloadIcon} alt="" />
          </button>
          <button
            className={styles.removeButton}
            onClick={() => onRemove(weather.id)}
            aria-label={`Remove ${weather.city}`}
          >
            <img src={removeIcon} alt="" />
          </button>
        </div>
      </div>

      {(refreshing || refreshError) && (
        <div
          className={[styles.cardNotice, refreshError ? styles.isError : ''].join(' ')}
          aria-live="polite"
        >
          {refreshing && <span className="spinner" />}
          {refreshing ? 'Refreshing weather…' : refreshError}
        </div>
      )}

      <div className={styles.weatherMain}>
        <div className={styles.temperature}>
          <span>{Math.round(weather.temperature)}</span>
          <sup>°{unit}</sup>
        </div>
      </div>

      <div className={styles.conditionRow}>
        <div>
          <p>{getWeatherLabel(weather.weatherCode)}</p>
          <span className={styles.updatedTime}>Updated {updatedTime}</span>
        </div>
      </div>
    </article>
  );
}
