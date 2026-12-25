import { useCallback, useEffect, useState } from 'react';
import {
  createCar as createApiCar,
  deleteCar as deleteApiCar,
  fetchCar,
  fetchCars,
  mapApiCarToStockVehicle,
  updateCar as updateApiCar,
  type CarFormPayload,
} from '../api/carsApi';
import { invalidateWebsiteStockCache } from '../../hooks/useWebsiteStock';
import type { CrmUser, StockVehicle } from '../types/crm.types';

function upsertVehicle(list: StockVehicle[], vehicle: StockVehicle): StockVehicle[] {
  const idx = list.findIndex((v) => v.id === vehicle.id);
  if (idx >= 0) {
    const next = [...list];
    next[idx] = vehicle;
    return next;
  }
  return [vehicle, ...list];
}

export function useApiCarsState(apiUser: CrmUser | null) {
  const [apiVehicles, setApiVehicles] = useState<StockVehicle[]>([]);
  const [carsLoading, setCarsLoading] = useState(false);
  const enabled = Boolean(apiUser);

  const refreshCars = useCallback(async () => {
    if (!enabled) return;
    setCarsLoading(true);
    try {
      const res = await fetchCars({ limit: 200 });
      setApiVehicles(res.cars.map(mapApiCarToStockVehicle));
    } catch {
      /* keep prior */
    } finally {
      setCarsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void refreshCars();
  }, [refreshCars]);

  const hydrateCar = useCallback(async (id: string) => {
    const res = await fetchCar(id);
    const vehicle = mapApiCarToStockVehicle(res.car);
    setApiVehicles((prev) => upsertVehicle(prev, vehicle));
    return vehicle;
  }, []);

  const createVehicle = useCallback(
    async (payload: CarFormPayload, imageFiles: File[] = []) => {
      const res = await createApiCar(payload, imageFiles);
      const vehicle = mapApiCarToStockVehicle(res.car);
      setApiVehicles((prev) => upsertVehicle(prev, vehicle));
      invalidateWebsiteStockCache();
      return vehicle;
    },
    [],
  );

  const updateVehicle = useCallback(
    async (id: string, payload: Partial<CarFormPayload>, imageFiles: File[] = []) => {
      const res = await updateApiCar(id, payload, imageFiles);
      const vehicle = mapApiCarToStockVehicle(res.car);
      setApiVehicles((prev) => upsertVehicle(prev, vehicle));
      invalidateWebsiteStockCache();
      return vehicle;
    },
    [],
  );

  const deleteVehicle = useCallback(async (id: string) => {
    await deleteApiCar(id);
    setApiVehicles((prev) => prev.filter((v) => v.id !== id));
    invalidateWebsiteStockCache();
  }, []);

  return {
    enabled,
    apiVehicles,
    carsLoading,
    refreshCars,
    hydrateCar,
    createVehicle,
    updateVehicle,
    deleteVehicle,
  };
}