import type { Car } from '../types/car.types';

/**
 * Display extras for legacy slug ids when the public API has no location/owners/bodyType fields.
 * Not inventory — stock always comes from GET /api/public/cars.
 */
export const WEBSITE_CATALOG_META: Record<
  string,
  { location: string; owners: number; bodyType?: Car['bodyType'] }
> = {
  'maruti-swift-2019': { location: 'Kondhwa, Pune', owners: 1, bodyType: 'Hatchback' },
  'hyundai-i20-2020': { location: 'NIBM, Pune', owners: 1, bodyType: 'Hatchback' },
  'honda-city-2018': { location: 'Undri, Pune', owners: 2, bodyType: 'Sedan' },
  'hyundai-verna-2021': { location: 'Mohammadwadi, Pune', owners: 1, bodyType: 'Sedan' },
  'hyundai-creta-2020': { location: 'Bibwewadi, Pune', owners: 1, bodyType: 'SUV' },
  'kia-seltos-2022': { location: 'Katraj, Pune', owners: 1, bodyType: 'SUV' },
  'tata-nexon-2021': { location: 'Ganga Dham, Pune', owners: 1, bodyType: 'SUV' },
  'toyota-innova-2017': { location: 'Kondhwa, Pune', owners: 2, bodyType: 'SUV' },
  'volkswagen-polo-2018': { location: 'Kondhwa, Pune', owners: 2, bodyType: 'Hatchback' },
  'skoda-slavia-2022': { location: 'NIBM, Pune', owners: 1, bodyType: 'Sedan' },
};