import { useCallback, useEffect, useState } from 'react';
import type { Car } from '../types/car.types';
import { fetchPublicCars, mapPublicApiCarToWebsiteCar } from '../api/publicCarsApi';

export const WEBSITE_STOCK_INVALIDATED_EVENT = 'unity:website-stock-changed';

let sharedCache: Car[] | null = null;
let sharedLoad: Promise<Car[]> | null = null;

async function loadWebsiteStockFromApi(): Promise<Car[]> {
  const rows = await fetchPublicCars({ limit: 100 });
  if (!rows.length) return [];
  return rows.map((row) => mapPublicApiCarToWebsiteCar(row));
}

function loadStock(force = false): Promise<Car[]> {
  if (!force && sharedCache) return Promise.resolve(sharedCache);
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

/** Force refetch from API and update the in-memory cache. */
export async function reloadWebsiteStock(): Promise<Car[]> {
  sharedCache = null;
  return loadStock(true);
}

export function prefetchWebsiteStock(): Promise<Car[]> {
  return loadStock();
}

/** Call after admin stock create/update/delete so all public pages refetch. */
export function invalidateWebsiteStockCache(): void {
  sharedCache = null;
  sharedLoad = null;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(WEBSITE_STOCK_INVALIDATED_EVENT));
  }
}

export function useWebsiteStock(): Car[] {
  const [cars, setCars] = useState<Car[]>(sharedCache ?? []);

  const refreshFromApi = useCallback(() => {
    void reloadWebsiteStock().then((next) => setCars(next));
  }, []);

  useEffect(() => {
    let cancelled = false;
    void loadStock().then((next) => {
      if (!cancelled) setCars(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onInvalidate = () => refreshFromApi();
    window.addEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onInvalidate);
    return () => window.removeEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onInvalidate);
  }, [refreshFromApi]);

  return cars;
}

export function useWebsiteStockInvalidation(onInvalidate: () => void): void {
  useEffect(() => {
    window.addEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onInvalidate);
    return () => window.removeEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onInvalidate);
  }, [onInvalidate]);
}