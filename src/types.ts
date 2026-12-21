export type Unit = 'C' | 'F';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export type GeocodingResponse = {
  results?: {
    id: number;
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }[];
};

export type ForecastResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
};

export type WeatherResult = {
  id: number;
  cityName: string;
  country: string;
  temperature: number;
  weatherCode: number;
  fetchedAt: number;
  longitude: number;
  latitude: number;
  unit: Unit;
};

export type BackgroundTemp = 'freezing' | 'cold' | 'warm' | 'hot';

export type WeatherCardData = {
  id: string;
  city: string;
  country: string;
  temperature: number;
  unit: Unit;
  weatherCode: number;
  updatedAt: number;
  backgroundTemp: BackgroundTemp;
};

export type SavedLocation = {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  units: Unit;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
};

export type RefreshResult =
  | { status: 'success'; weather: NonNullable<SavedLocation['weather']> }
  | { status: 'error'; error: string };
