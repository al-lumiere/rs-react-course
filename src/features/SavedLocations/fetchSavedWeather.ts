import type { SavedLocation, ForecastResponse } from '../../types';

export async function fetchSavedWeather(location: SavedLocation, signal: AbortSignal) {
  const weatherURL = new URL('https://api.open-meteo.com/v1/forecast');
  weatherURL.searchParams.set('latitude', String(location.latitude));
  weatherURL.searchParams.set('longitude', String(location.longitude));
  weatherURL.searchParams.set('current', 'temperature_2m,weather_code');
  weatherURL.searchParams.set(
    'temperature_unit',
    location.units === 'F' ? 'fahrenheit' : 'celsius',
  );

  const weatherRes = await fetch(weatherURL, { signal });

  if (!weatherRes.ok) throw new Error('Weather fetch failed');
  const weatherData: ForecastResponse = await weatherRes.json();
  const temperature = weatherData.current.temperature_2m;

  return {
    tempC: location.units === 'F' ? ((temperature - 32) * 5) / 9 : temperature,
    code: weatherData.current.weather_code,
    fetchedAt: Date.now(),
  };
}
