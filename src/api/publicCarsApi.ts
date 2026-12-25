import { API_BASE_URL } from '../crm/api/config';
import type { BudgetRange, Car, FuelType, Transmission } from '../types/car.types';
import { WEBSITE_CATALOG_META } from '../data/websiteCatalogMeta';
import { inferBodyType } from '../utils/inferBodyType';

export interface ApiPublicCar {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  description: string;
  images: string[];
  showOnWebsite: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicCarsQuery {
  limit?: number;
  page?: number;
  q?: string;
  make?: string;
  model?: string;
  fuelType?: string;
  transmission?: string;
  minPrice?: number;
  maxPrice?: number;
}

interface PublicCarsResponse {
  ok: boolean;
  cars: ApiPublicCar[];
}

interface PublicCarResponse {
  ok: boolean;
  car: ApiPublicCar;
  message?: string;
}

const FUEL_MAP: Record<string, FuelType> = {
  petrol: 'Petrol',
  diesel: 'Diesel',
  cng: 'CNG',
  electric: 'Electric',
};

function mapFuel(value: string): FuelType {
  return FUEL_MAP[value.toLowerCase()] ?? 'Petrol';
}

function mapTransmission(value: string): Transmission {
  return value.toLowerCase() === 'automatic' ? 'Automatic' : 'Manual';
}

export function mapPublicApiCarToWebsiteCar(api: ApiPublicCar, locationFallback = 'Pune'): Car {
  const brand = api.make;
  const model = api.model;
  const images = api.images?.length ? api.images : [];
  const meta = WEBSITE_CATALOG_META[api.id];
  return {
    id: api.id,
    brand,
    model,
    year: api.year,
    kilometres: api.mileage,
    fuelType: mapFuel(api.fuelType),
    transmission: mapTransmission(api.transmission),
    price: api.price,
    location: meta?.location ?? locationFallback,
    bodyType: meta?.bodyType ?? inferBodyType(brand, model),
    image: images[0] ?? '',
    images,
    color: api.color,
    owners: meta?.owners ?? 1,
    description: api.description ?? '',
  };
}

export function budgetToPriceRange(budget: BudgetRange): { minPrice?: number; maxPrice?: number } {
  switch (budget) {
    case 'under-5':
      return { maxPrice: 500_000 };
    case '5-10':
      return { minPrice: 500_000, maxPrice: 1_000_000 };
    case '10-15':
      return { minPrice: 1_000_000, maxPrice: 1_500_000 };
    case '15-plus':
      return { minPrice: 1_500_000 };
    default:
      return {};
  }
}

function apiBase(): string {
  return API_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
}

function buildPublicCarsSearchParams(query: PublicCarsQuery): URLSearchParams {
  const q = new URLSearchParams();
  q.set('limit', String(query.limit ?? 100));
  if (query.page) q.set('page', String(query.page));
  if (query.q?.trim()) q.set('q', query.q.trim());
  if (query.make?.trim()) q.set('make', query.make.trim());
  if (query.model?.trim()) q.set('model', query.model.trim());
  if (query.fuelType?.trim()) q.set('fuelType', query.fuelType.trim().toLowerCase());
  if (query.transmission?.trim()) {
    q.set('transmission', query.transmission.trim().toLowerCase());
  }
  if (query.minPrice != null) q.set('minPrice', String(query.minPrice));
  if (query.maxPrice != null) q.set('maxPrice', String(query.maxPrice));
  return q;
}

export async function fetchPublicCars(query: PublicCarsQuery = {}): Promise<ApiPublicCar[]> {
  const params = buildPublicCarsSearchParams(query);
  const url = `${apiBase()}/api/public/cars?${params.toString()}`;

  let response: Response;
  try {
    response = await fetch(url, { cache: 'no-store' });
  } catch {
    return [];
  }

  const data = (await response.json().catch(() => ({}))) as PublicCarsResponse;
  if (!response.ok || !data.ok || !Array.isArray(data.cars)) {
    return [];
  }
  return data.cars;
}

export async function fetchPublicCarById(id: string): Promise<ApiPublicCar | null> {
  const url = `${apiBase()}/api/public/cars/${encodeURIComponent(id)}`;
  let response: Response;
  try {
    response = await fetch(url, { cache: 'no-store' });
  } catch {
    return null;
  }
  const data = (await response.json().catch(() => ({}))) as PublicCarResponse;
  if (!response.ok || !data.ok || !data.car) {
    return null;
  }
  return data.car;
}