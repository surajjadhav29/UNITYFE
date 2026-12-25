import { invalidateWebsiteStockCache } from '../../hooks/useWebsiteStock';
import { API_BASE_URL } from './config';
import { loadAuthToken } from '../storage/authToken';
import { ApiError } from './client';
import type { FuelType, StockVehicle, Transmission, VehicleAvailability } from '../types/crm.types';

export interface ApiCarRecord {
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

export interface CarListResponse {
  ok: boolean;
  cars: ApiCarRecord[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export interface CarDetailResponse {
  ok: boolean;
  car: ApiCarRecord;
}

function authHeaders(): Headers {
  const headers = new Headers();
  const token = loadAuthToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  return headers;
}

async function carsFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: init.headers ?? authHeaders(),
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check that the API is running.');
  }
  const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!response.ok) {
    throw new ApiError(response.status, data.message ?? `Request failed (${response.status})`);
  }
  return data as T;
}

const FUEL_MAP: Record<string, FuelType> = {
  petrol: 'Petrol',
  diesel: 'Diesel',
  cng: 'CNG',
  electric: 'Electric',
  hybrid: 'Hybrid',
};

function mapFuel(value: string): FuelType {
  return FUEL_MAP[value.toLowerCase()] ?? 'Petrol';
}

function mapTransmission(value: string): Transmission {
  const t = value.toLowerCase();
  return t === 'automatic' ? 'Automatic' : 'Manual';
}

function mapStatusToAvailability(status: string): VehicleAvailability {
  const s = status.toLowerCase();
  if (s === 'sold') return 'Sold';
  if (s === 'reserved') return 'Reserved';
  return 'Available';
}

export function collectStockImageUrls(input: {
  images?: string[];
  image?: string;
  gallery?: string[];
}): string[] {
  if (input.images?.length) {
    return input.images.map((url) => url.trim()).filter(Boolean);
  }
  return [input.image ?? '', ...(input.gallery ?? [])].map((url) => url.trim()).filter(Boolean);
}

export function mapApiCarToStockVehicle(api: ApiCarRecord): StockVehicle {
  const images = (api.images ?? []).map((url) => url.trim()).filter(Boolean);
  const fuel = mapFuel(api.fuelType);
  const transmission = mapTransmission(api.transmission);
  return {
    id: api.id,
    brand: api.make,
    model: api.model,
    year: api.year,
    kilometres: api.mileage,
    fuelType: fuel,
    transmission,
    color: api.color,
    sellingPrice: api.price,
    images,
    image: images[0] ?? '',
    gallery: images.length > 1 ? images.slice(1) : [],
    description: api.description ?? '',
    availability: mapStatusToAvailability(api.status),
    showOnWebsite: api.showOnWebsite,
    createdAt: api.createdAt,
    updatedAt: api.updatedAt,
  };
}

export type CarFormPayload = {
  brand: string;
  model: string;
  year: number;
  kilometres: number;
  fuelType: FuelType;
  transmission: Transmission;
  color: string;
  sellingPrice: number;
  description: string;
  availability: VehicleAvailability;
  showOnWebsite: boolean;
  images: string[];
};

function availabilityToStatus(availability: VehicleAvailability): string {
  if (availability === 'Sold') return 'sold';
  if (availability === 'Reserved') return 'reserved';
  return 'available';
}

function buildCarFormData(payload: CarFormPayload, imageFiles: File[]): FormData {
  const imageUrls = collectStockImageUrls(payload);
  const form = new FormData();
  form.append('make', payload.brand.trim());
  form.append('model', payload.model.trim());
  form.append('year', String(payload.year));
  form.append('mileage', String(payload.kilometres));
  form.append('price', String(payload.sellingPrice));
  form.append('fuelType', payload.fuelType.toLowerCase());
  form.append('transmission', payload.transmission.toLowerCase());
  form.append('color', payload.color.trim() || '—');
  form.append('description', payload.description ?? '');
  form.append('status', availabilityToStatus(payload.availability));
  form.append('showOnWebsite', payload.showOnWebsite ? 'true' : 'false');

  if (imageUrls.length) {
    form.append('images', JSON.stringify(imageUrls));
    form.append('image', imageUrls[0]);
  }
  for (const file of imageFiles) {
    form.append('images', file);
  }

  return form;
}

export async function fetchCars(params?: { page?: number; limit?: number }): Promise<CarListResponse> {
  const q = new URLSearchParams();
  if (params?.page) q.set('page', String(params.page));
  if (params?.limit) q.set('limit', String(params.limit));
  const qs = q.toString();
  return carsFetch<CarListResponse>(`/api/cars${qs ? `?${qs}` : ''}`);
}

export async function fetchCar(id: string): Promise<CarDetailResponse> {
  return carsFetch<CarDetailResponse>(`/api/cars/${encodeURIComponent(id)}`);
}

export async function createCar(
  payload: CarFormPayload,
  imageFiles: File[] = [],
): Promise<CarDetailResponse> {
  const form = buildCarFormData(payload, imageFiles);
  const res = await carsFetch<CarDetailResponse>('/api/cars', {
    method: 'POST',
    body: form,
    headers: authHeaders(),
  });
  invalidateWebsiteStockCache();
  return res;
}

export async function updateCar(
  id: string,
  payload: Partial<CarFormPayload>,
  imageFiles: File[] = [],
): Promise<CarDetailResponse> {
  const full: CarFormPayload = {
    brand: payload.brand ?? '',
    model: payload.model ?? '',
    year: payload.year ?? new Date().getFullYear(),
    kilometres: payload.kilometres ?? 0,
    fuelType: payload.fuelType ?? 'Petrol',
    transmission: payload.transmission ?? 'Manual',
    color: payload.color ?? '',
    sellingPrice: payload.sellingPrice ?? 0,
    description: payload.description ?? '',
    availability: payload.availability ?? 'Available',
    showOnWebsite: payload.showOnWebsite ?? false,
    images: payload.images ?? collectStockImageUrls(payload),
  };
  const form = buildCarFormData(full, imageFiles);
  const res = await carsFetch<CarDetailResponse>(`/api/cars/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: form,
    headers: authHeaders(),
  });
  invalidateWebsiteStockCache();
  return res;
}

export async function deleteCar(id: string): Promise<{ ok: boolean; message?: string }> {
  const res = await carsFetch<{ ok: boolean; message?: string }>(
    `/api/cars/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
  );
  invalidateWebsiteStockCache();
  return res;
}

export async function toggleCarWebsite(id: string): Promise<CarDetailResponse> {
  const res = await carsFetch<CarDetailResponse>(`/api/cars/${encodeURIComponent(id)}/toggle-website`, {
    method: 'PATCH',
  });
  invalidateWebsiteStockCache();
  return res;
}

export async function uploadCarImages(files: File[]): Promise<string[]> {
  if (!files.length) return [];
  const form = new FormData();
  for (const file of files) form.append('images', file);
  const data = await carsFetch<{ ok: boolean; urls: string[] }>('/api/cars/upload-images', {
    method: 'POST',
    body: form,
    headers: authHeaders(),
  });
  return data.urls ?? [];
}