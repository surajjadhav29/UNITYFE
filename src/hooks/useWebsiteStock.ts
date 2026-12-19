import { useSyncExternalStore } from 'react';
import { CARS } from '../data/cars';
import type { Car } from '../types/car.types';
import { CRM_STORAGE_KEY } from '../crm/constants';
import { normalizeLoadedState } from '../crm/utils/migrateState';
import { inferBodyType } from '../utils/inferBodyType';

function shortRegistrationCode(reg?: string): string | undefined {
  if (!reg?.trim()) return 'MH';
  const compact = reg.replace(/\s+/g, '').toUpperCase();
  const state = compact.slice(0, 2);
  const digits = compact.slice(2).match(/\d{1,2}/)?.[0];
  return digits ? `${state}-${digits}` : state;
}

/** Cached so getSnapshot returns a stable reference (required by useSyncExternalStore). */
let cachedRawKey: string | null | undefined = undefined;
let cachedCars: Car[] = CARS;

function mapCrmCars(raw: string | null): Car[] {
  if (!raw) return CARS;
  try {
    const state = normalizeLoadedState(JSON.parse(raw) as unknown);
    const mapped = state.vehicles
      .filter(
        (v) =>
          v.showOnWebsite &&
          v.availability !== 'Sold' &&
          v.availability !== 'Inactive',
      )
      .map(
        (v): Car => ({
          id: v.id,
          brand: v.brand,
          model: v.model,
          year: v.year,
          kilometres: v.kilometres,
          fuelType: v.fuelType as Car['fuelType'],
          transmission: v.transmission,
          price: v.sellingPrice,
          location: v.registrationCity ?? 'Pune',
          bodyType: inferBodyType(v.brand, v.model),
          image: v.image,
          color: v.color,
          owners: v.previousOwners ?? 1,
          description: v.description,
          variant: v.variant,
          registrationCode: shortRegistrationCode(v.registrationNumber),
        }),
      );
    return mapped.length > 0 ? mapped : CARS;
  } catch {
    return CARS;
  }
}

function getSnapshot(): Car[] {
  const raw =
    typeof localStorage === 'undefined' ? null : localStorage.getItem(CRM_STORAGE_KEY);
  if (raw === cachedRawKey) {
    return cachedCars;
  }
  cachedRawKey = raw;
  cachedCars = mapCrmCars(raw);
  return cachedCars;
}

function getServerSnapshot(): Car[] {
  return CARS;
}

function subscribe(onStoreChange: () => void) {
  const handler = () => {
    // Force re-read on next getSnapshot (CRM may have rewritten the same key).
    cachedRawKey = undefined;
    onStoreChange();
  };
  window.addEventListener('storage', handler);
  window.addEventListener('unity-crm-update', handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener('unity-crm-update', handler);
  };
}

export function useWebsiteStock(): Car[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
