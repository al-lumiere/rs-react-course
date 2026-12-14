const conditions = [
  { codes: [0], label: 'Clear sky' },
  { codes: [1], label: 'Mostly clear' },
  { codes: [2], label: 'Partly cloudy' },
  { codes: [3], label: 'Overcast' },
  { codes: [45, 48], label: 'Fog' },
  { codes: [51, 53, 55], label: 'Drizzle' },
  { codes: [56, 57], label: 'Freezing drizzle' },
  { codes: [61, 63, 65], label: 'Rain' },
  { codes: [66, 67], label: 'Freezing rain' },
  { codes: [71, 73, 75, 77], label: 'Snow' },
  { codes: [80, 81, 82], label: 'Rain showers' },
  { codes: [85, 86], label: 'Snow showers' },
  { codes: [95, 97], label: 'Thunderstorm' },
  { codes: [96, 99], label: 'Thunderstorm with hail' },
];

export function getWeatherLabel(code: number): string {
  return conditions.find(({ codes }) => codes.includes(code))?.label ?? 'Weather unavailable';
}
