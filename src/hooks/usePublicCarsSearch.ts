import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  budgetToPriceRange,
  fetchPublicCars,
  mapPublicApiCarToWebsiteCar,
} from '../api/publicCarsApi';
import type { BudgetRange, Car, CarCategoryFilter, PriceSort } from '../types/car.types';
import { WEBSITE_STOCK_INVALIDATED_EVENT } from './useWebsiteStock';

function isBudgetRange(value: string | null): value is BudgetRange {
  return (
    value === 'any' ||
    value === 'under-5' ||
    value === '5-10' ||
    value === '10-15' ||
    value === '15-plus'
  );
}

function categoryFromParam(value: string | null): CarCategoryFilter {
  if (value === 'Hatchback' || value === 'Sedan' || value === 'SUV') {
    return value;
  }
  return 'All Cars';
}

export function usePublicCarsSearch(options?: { enabled?: boolean }) {
  const enabled = options?.enabled !== false;
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(enabled);

  const budgetParam = searchParams.get('budget');
  const budget: BudgetRange = isBudgetRange(budgetParam) ? budgetParam : 'any';
  const category = categoryFromParam(searchParams.get('type'));
  const sort = (searchParams.get('sort') as PriceSort) || 'none';

  const apiQueryKey = useMemo(() => {
    const price = budgetToPriceRange(budget);
    return JSON.stringify({
      q: searchParams.get('q') ?? '',
      make: searchParams.get('brand') ?? '',
      model: searchParams.get('model') ?? '',
      fuelType: searchParams.get('fuel') ?? '',
      transmission: searchParams.get('transmission') ?? '',
      ...price,
    });
  }, [searchParams, budget]);

  useEffect(() => {
    if (!enabled) {
      setCars([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    function runFetch() {
      setLoading(true);
      const price = budgetToPriceRange(budget);
      const cityQ = searchParams.get('city')?.trim();
      const qText = [searchParams.get('q') ?? '', cityQ].filter(Boolean).join(' ').trim();

      void fetchPublicCars({
        limit: 100,
        q: qText || undefined,
        make: searchParams.get('brand')?.trim() || undefined,
        model: searchParams.get('model')?.trim() || undefined,
        fuelType: searchParams.get('fuel')?.trim() || undefined,
        transmission: searchParams.get('transmission')?.trim() || undefined,
        ...price,
      })
        .then((rows) => {
          if (cancelled) return;
          let mapped = rows.map((row) => mapPublicApiCarToWebsiteCar(row));
          if (category !== 'All Cars') {
            mapped = mapped.filter((c) => c.bodyType === category);
          }
          if (sort === 'price-asc') {
            mapped = [...mapped].sort((a, b) => a.price - b.price);
          } else if (sort === 'price-desc') {
            mapped = [...mapped].sort((a, b) => b.price - a.price);
          } else if (sort === 'year-desc') {
            mapped = [...mapped].sort((a, b) => b.year - a.year);
          }
          setCars(mapped);
        })
        .catch(() => {
          if (!cancelled) setCars([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }

    runFetch();
    const onStockChanged = () => runFetch();
    window.addEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onStockChanged);

    return () => {
      cancelled = true;
      window.removeEventListener(WEBSITE_STOCK_INVALIDATED_EVENT, onStockChanged);
    };
  }, [enabled, apiQueryKey, budget, category, sort, searchParams]);

  return { cars, loading };
}