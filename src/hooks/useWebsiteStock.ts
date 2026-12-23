import { useEffect, useState } from 'react';
import type { Car } from '../types/car.types';
import { fetchPublicCars, mapPublicApiCarToWebsiteCar } from '../api/publicCarsApi';

let sharedCache: Car[] | null = null;
let sharedLoad: Promise<Car[]> | null = null;

async function loadWebsiteStockFromApi(): Promise<Car[]> {
  const rows = await fetchPublicCars({ limit: 100 });
  if (!rows.length) return [];
  return rows.map((row) => mapPublicApiCarToWebsiteCar(row));
}

function loadStock(): Promise<Car[]> {
  if (sharedCache) return Promise.resolve(sharedCache);
  if (sharedLoad) return sharedLoad;
  sharedLoad = loadWebsiteStockFromApi()
    .then((apiCars) => {
      sharedCache = apiCars;
      return sharedCache;
    })
    .catch(() => {
      sharedCache = [];
      return sharedCache;
    })
    .finally(() => {
      sharedLoad = null;
    });
  return sharedLoad;
}

export function prefetchWebsiteStock(): Promise<Car[]> {
  return loadStock();
}

export function useWebsiteStock(): Car[] {
  const [cars, setCars] = useState<Car[]>(sharedCache ?? []);

  useEffect(() => {
    let cancelled = false;
    void loadStock().then((next) => {
      if (!cancelled) setCars(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return cars;
}

/** Call after admin changes stock so the public site refetches. */
export function invalidateWebsiteStockCache(): void {
  sharedCache = null;
}