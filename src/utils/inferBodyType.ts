import type { BodyType } from '../types/car.types';

/** Guess body type when CRM record has no segment (keeps filters & similar cars accurate). */
export function inferBodyType(brand: string, model: string): BodyType {
  const s = `${brand} ${model}`.toLowerCase();
  if (/creta|seltos|nexon|xuv|hector|fortuner|venue|brezza|vitara|ecosport|taigun|kushaq|carens|innova|scorpio|thar|harrier|safari|bolero/.test(s)) {
    return 'SUV';
  }
  if (/swift|i20|polo|altroz|baleno|glanza|jazz|tiago|celerio|micra|figo|kwid/.test(s)) {
    return 'Hatchback';
  }
  return 'Sedan';
}