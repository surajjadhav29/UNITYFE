import type { Car } from '../types/car.types';
import { absoluteUrl } from './site';

export function stockItemListJsonLd(cars: Car[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Used cars at Unity Auto Solution, Kondhwa Pune',
    numberOfItems: cars.length,
    itemListElement: cars.slice(0, 50).map((car, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${car.year} ${car.brand} ${car.model}`,
      url: absoluteUrl(`/cars/${car.id}`),
    })),
  };
}