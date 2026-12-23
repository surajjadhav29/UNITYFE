import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePublicCarsSearch } from '../../hooks/usePublicCarsSearch';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import type {
  BudgetRange,
  CarCategoryFilter,
  PriceSort,
} from '../../types/car.types';
import { matchesBudget } from '../../utils/format';
import { CarCard } from './CarCard';
import styles from './AvailableCars.module.css';

const CATEGORIES: CarCategoryFilter[] = [
  'All Cars',
  'Hatchback',
  'Sedan',
  'SUV',
];

const BUDGET_CHIPS: { value: BudgetRange; label: string }[] = [
  { value: 'any', label: 'All budgets' },
  { value: 'under-5', label: 'Under ₹5L' },
  { value: '5-10', label: '₹5–10L' },
  { value: '10-15', label: '₹10–15L' },
  { value: '15-plus', label: '₹15L+' },
];

const SORT_OPTIONS: { value: PriceSort; label: string }[] = [
  { value: 'none', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'year-desc', label: 'Newest First' },
];

interface AvailableCarsProps {
  heading?: string;
  subtitle?: string;
  /** Limit cards on homepage; omit for full browse. */
  limit?: number;
  showViewAll?: boolean;
  /** Base path for budget filter links (default `/cars`). */
  inventoryBase?: string;
  /** GadiDikhao-style buy page listing strip. */
  layout?: 'default' | 'buy';
}

function isBudgetRange(value: string | null): value is BudgetRange {
  return (
    value === 'any' ||
    value === 'under-5' ||
    value === '5-10' ||
    value === '10-15' ||
    value === '15-plus'
  );
}

function isPriceSort(value: string | null): value is PriceSort {
  return (
    value === 'none' ||
    value === 'price-asc' ||
    value === 'price-desc' ||
    value === 'year-desc'
  );
}

function categoryFromParam(value: string | null): CarCategoryFilter {
  if (value === 'Hatchback' || value === 'Sedan' || value === 'SUV') {
    return value;
  }
  return 'All Cars';
}

export function AvailableCars({
  heading = 'Featured cars',
  subtitle = 'Handpicked stock from the Kondhwa showroom — clear price, real photos.',
  limit,
  showViewAll = false,
  inventoryBase = '/cars',
  layout = 'default',
}: AvailableCarsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const budgetParam = searchParams.get('budget');
  const budget: BudgetRange = isBudgetRange(budgetParam) ? budgetParam : 'any';
  const typeParam = searchParams.get('type');
  const brandParam = searchParams.get('brand') ?? '';
  const modelParam = searchParams.get('model') ?? '';
  const fuelParam = searchParams.get('fuel') ?? '';
  const transmissionParam = searchParams.get('transmission') ?? '';
  const cityParam = searchParams.get('city') ?? '';
  const sortParam = searchParams.get('sort');
  const sortFromUrl: PriceSort = isPriceSort(sortParam) ? sortParam : 'none';

  const [category, setCategory] = useState<CarCategoryFilter>(() =>
    categoryFromParam(typeParam),
  );
  const [sort, setSort] = useState<PriceSort>(sortFromUrl);

  const isBuyLayout = layout === 'buy';
  const isBrowse = limit === undefined;
  const homeStock = useWebsiteStock();
  const { cars: apiCars, loading: apiLoading } = usePublicCarsSearch({ enabled: isBrowse });
  const stock = isBrowse ? apiCars : homeStock;

  useEffect(() => {
    setCategory(categoryFromParam(searchParams.get('type')));
    const nextSort = searchParams.get('sort');
    setSort(isPriceSort(nextSort) ? nextSort : 'none');
  }, [searchParams]);

  const cars = useMemo(() => {
    if (isBrowse) {
      return typeof limit === 'number' ? stock.slice(0, limit) : stock;
    }

    const query = initialQuery.trim().toLowerCase();

    const filtered = stock.filter((car) => {
      const matchesCategory =
        category === 'All Cars' || car.bodyType === category;
      const matchesQuery =
        query.length === 0 ||
        `${car.brand} ${car.model} ${car.location} ${car.fuelType} ${car.bodyType}`
          .toLowerCase()
          .includes(query);
      const matchesBrand =
        !brandParam ||
        car.brand.toLowerCase() === brandParam.toLowerCase();
      const matchesModel =
        !modelParam ||
        car.model.toLowerCase().includes(modelParam.toLowerCase());
      const matchesFuel = !fuelParam || car.fuelType === fuelParam;
      const matchesTransmission =
        !transmissionParam || car.transmission === transmissionParam;
      const matchesCity =
        !cityParam ||
        car.location.toLowerCase().includes(cityParam.toLowerCase()) ||
        query.includes(cityParam.toLowerCase());

      return (
        matchesCategory &&
        matchesQuery &&
        matchesBudget(car, budget) &&
        matchesBrand &&
        matchesModel &&
        matchesFuel &&
        matchesTransmission &&
        matchesCity
      );
    });

    let next = filtered;
    if (sort === 'price-asc') {
      next = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      next = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sort === 'year-desc') {
      next = [...filtered].sort((a, b) => b.year - a.year);
    }
    return typeof limit === 'number' ? next.slice(0, limit) : next;
  }, [
    brandParam,
    budget,
    category,
    cityParam,
    fuelParam,
    initialQuery,
    limit,
    modelParam,
    sort,
    stock,
    transmissionParam,
    isBrowse,
  ]);

  function budgetHref(next: BudgetRange): string {
    const params = new URLSearchParams(searchParams);
    if (next === 'any') params.delete('budget');
    else params.set('budget', next);
    const search = params.toString();
    const base = inventoryBase;
    return search ? `${base}?${search}` : base;
  }

  function setSortAndUrl(next: PriceSort) {
    setSort(next);
    if (isBuyLayout && isBrowse) {
      const params = new URLSearchParams(searchParams);
      if (next === 'none') params.delete('sort');
      else params.set('sort', next);
      setSearchParams(params, { replace: true });
    }
  }

  const buyHeading =
    cars.length === 1 ? '1 car available' : `${cars.length} cars available`;

  const sectionClass =
    isBuyLayout && isBrowse
      ? `${styles.section} ${styles.sectionBuy}`
      : styles.section;

  return (
    <section
      id="available-cars"
      className={sectionClass}
      aria-labelledby="cars-heading"
    >
      <div className="container">
        {isBuyLayout && isBrowse ? (
          <div className={styles.buyToolbar}>
            <h2 id="cars-heading" className={styles.buyCount}>
              {buyHeading}
            </h2>
            <div className={styles.sortPills} role="group" aria-label="Sort listings">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={
                    sort === option.value ? styles.sortPillActive : styles.sortPill
                  }
                  aria-pressed={sort === option.value}
                  onClick={() => setSortAndUrl(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.header}>
            <div>
              {!isBuyLayout ? <p className={styles.kicker}>Inventory</p> : null}
              <h2 id="cars-heading">{heading}</h2>
              {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
            </div>
            {showViewAll ? (
              <Link className={styles.viewAll} to={inventoryBase}>
                View all cars
              </Link>
            ) : null}
          </div>
        )}

        {isBrowse && !isBuyLayout ? (
          <div className={styles.budgetRow} role="group" aria-label="Budget">
            <span className={styles.budgetLabel}>Budget</span>
            {BUDGET_CHIPS.map((chip) => (
              <Link
                key={chip.value}
                to={budgetHref(chip.value)}
                className={
                  budget === chip.value ? styles.budgetChipActive : styles.budgetChip
                }
                aria-current={budget === chip.value ? 'true' : undefined}
              >
                {chip.label}
              </Link>
            ))}
          </div>
        ) : null}

        {!isBuyLayout ? (
          <div className={styles.controls}>
            <div className={styles.filters} role="group" aria-label="Car category">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`${styles.filter} ${
                    category === item ? styles.filterActive : ''
                  }`}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className={styles.sortWrap}>
              <label htmlFor="car-sort">Sort</label>
              <select
                id="car-sort"
                className={styles.sort}
                value={sort}
                onChange={(event) => setSort(event.target.value as PriceSort)}
              >
                <option value="none">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Newest First</option>
              </select>
            </div>
          </div>
        ) : null}

        {apiLoading && isBrowse ? (
          <p className={styles.resultCount} role="status">
            Loading stock…
          </p>
        ) : null}

        {cars.length > 0 ? (
          <>
            {!limit && !isBuyLayout ? (
              <p className={styles.resultCount}>
                Showing <strong>{cars.length}</strong> of {stock.length} cars
                {initialQuery ? ` matching “${initialQuery}”` : ''}
              </p>
            ) : null}
            <div className={styles.grid}>
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </>
        ) : (
          <div className={styles.empty} role="status">
            <h3>No cars match these filters</h3>
            <p>
              Try another brand, budget, or fuel type — or{' '}
              <Link to={inventoryBase}>clear filters</Link>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}