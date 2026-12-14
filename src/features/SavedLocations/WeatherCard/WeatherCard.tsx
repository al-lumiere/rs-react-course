import type { WeatherCardData } from '../../../types';
import styles from './WeatherCard.module.css';
import reloadIcon from '../../../assets/reload.svg';
import removeIcon from '../../../assets/remove.svg';
import { getWeatherLabel } from '../../../utils/getWeatherLabel';

export function WeatherCardView({
  weather,
  refreshing,
  refreshError,
  onRefresh,
  onRemove,
}: {
  weather: WeatherCardData;
  refreshing: boolean;
  refreshError?: string;
  onRefresh: (weather: WeatherCardData) => void;
  onRemove: (id: string) => void;
}) {
  const unit = weather.unit;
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
            onClick={() => onRefresh(weather)}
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
