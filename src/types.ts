export type Unit = 'C' | 'F';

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
  };
};

export type WeatherResult = {
  id: number;
  cityName: string;
  country: string;
  temperature: number;
};

export type BackgroundTemp = 'freezing' | 'cold' | 'warm' | 'hot';
