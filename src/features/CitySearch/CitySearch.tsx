import { useState, useEffect } from 'react';
import { SearchInput } from './SearchInput/SearchInput';
import { SearchResult } from './SearchResult/SearchResult';
import { getBackgroundTemp } from '../../utils/getBackgroundTemp';
import type {
  Unit,
  GeocodingResponse,
  WeatherResult,
  ForecastResponse,
  SavedLocation,
} from '../../types';
import styles from './CitySearch.module.css';

type CitySearchProps = {
  onAddCity: (location: SavedLocation) => void;
  savedCityIds?: string[];
};

export function CitySearch({ onAddCity, savedCityIds = [] }: CitySearchProps) {
  const [weather, setWeather] = useState<{
    city: string;
    unit: Unit;
  }>({
    city: '',
    unit: 'C',
  });
  const [weatherResults, setWeatherResults] = useState<WeatherResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<boolean>(false);
  const [noResults, setNoResults] = useState<boolean>(false);

  function handleSearch(city: string, unit: Unit) {
    setWeather({ city: city.trim(), unit });
  }

  useEffect(() => {
    if (weather.city.length === 0) return;

    const controller = new AbortController();

    async function fetchWeatherByName() {
      try {
        setLoading(true);
        setSearchError(false);
        setNoResults(false);

        const cityURL = new URL('https://geocoding-api.open-meteo.com/v1/search');
        cityURL.searchParams.set('name', weather.city);
        cityURL.searchParams.set('count', '5');

        const cityRes = await fetch(cityURL, { signal: controller.signal });
        if (!cityRes.ok) throw new Error('Geocoding failed');

        const cityData: GeocodingResponse = await cityRes.json();
        const cityResults = cityData.results ?? [];

        if (cityResults.length === 0) {
          setWeatherResults([]);
          setNoResults(true);
          return;
        }

        const requests = cityResults.map(async (city) => {
          const weatherURL = new URL('https://api.open-meteo.com/v1/forecast');
          weatherURL.searchParams.set('latitude', String(city.latitude));
          weatherURL.searchParams.set('longitude', String(city.longitude));
          weatherURL.searchParams.set('current', 'temperature_2m,weather_code');
          weatherURL.searchParams.set(
            'temperature_unit',
            weather.unit === 'F' ? 'fahrenheit' : 'celsius',
          );

          const weatherRes = await fetch(weatherURL, {
            signal: controller.signal,
          });

          if (!weatherRes.ok) throw new Error('Weather fetch failed');

          const weatherData: ForecastResponse = await weatherRes.json();
          return {
            id: city.id,
            cityName: city.name,
            country: city.country ?? 'Unknown country',
            temperature: weatherData.current.temperature_2m,
            weatherCode: weatherData.current.weather_code,
            fetchedAt: Date.now(),
            latitude: city.latitude,
            longitude: city.longitude,
            unit: weather.unit,
          };
        });

        const results = await Promise.all(requests);
        setWeatherResults(results);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setSearchError(true);
          setWeatherResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeatherByName();
    return () => controller.abort();
  }, [weather]);

  const hasSearchContent = loading || searchError || noResults || weatherResults.length > 0;

  return (
    <div>
      <SearchInput loading={loading} handleSearch={handleSearch} />
      {hasSearchContent && (
        <div className={styles.searchResults}>
          {loading && (
            <div className={styles.searchState}>
              <span className={styles.spinner} />
              <span>Loading weather…</span>
            </div>
          )}
          {searchError && (
            <div className={`${styles.searchState} ${styles.isError}`}>
              We couldn’t load the weather. Please try again.
            </div>
          )}
          {noResults && (
            <div className={`${styles.searchState} ${styles.isEmpty}`}>
              No cities found. Try a different city name.
            </div>
          )}
          {!loading &&
            !searchError &&
            !noResults &&
            weatherResults.map((result) => (
              <SearchResult
                key={result.id}
                cityName={result.cityName}
                countryName={result.country}
                degree={Math.round(result.temperature)}
                unit={result.unit}
                backgroundTemp={getBackgroundTemp(result.temperature, result.unit)}
                handleAddCity={() =>
                  onAddCity({
                    country: result.country,
                    id: String(result.id),
                    name: result.cityName,
                    latitude: result.latitude,
                    longitude: result.longitude,
                    units: result.unit,
                    weather: {
                      tempC:
                        result.unit === 'F'
                          ? ((result.temperature - 32) * 5) / 9
                          : result.temperature,
                      code: result.weatherCode,
                      fetchedAt: result.fetchedAt,
                    },
                    status: 'success',
                  })
                }
                isAdded={savedCityIds.includes(String(result.id))}
              />
            ))}
        </div>
      )}
    </div>
  );
}
