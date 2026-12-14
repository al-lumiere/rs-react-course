import type { BackgroundTemp, Unit } from '../types';

export function getBackgroundTemp(temp: number, unit: Unit): BackgroundTemp {
  const celsius = unit === 'F' ? ((temp - 32) * 5) / 9 : temp;

  if (celsius <= 5) return 'freezing';
  if (celsius <= 15) return 'cold';
  if (celsius <= 25) return 'warm';
  return 'hot';
}
