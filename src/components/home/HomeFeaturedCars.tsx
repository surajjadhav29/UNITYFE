import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CarCard } from '../AvailableCars/CarCard';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import type { CarCategoryFilter, PriceSort } from '../../types/car.types';
import styles from './HomeFeaturedCars.module.css';

const CATEGORIES: CarCategoryFilter[] = ['All Cars', 'Hatchback', 'Sedan', 'SUV'];
const FEATURED_LIMIT = 6;

export function HomeFeaturedCars() {
  const stock = useWebsiteStock();
  const [category, setCategory] = useState<CarCategoryFilter>('All Cars');
  const [sort, setSort] = useState<PriceSort>('none');

  const cars = useMemo(() => {
    const filtered = stock.filter(
      (car) => category === 'All Cars' || car.bodyType === category,
    );
    let next = filtered;
    if (sort === 'price-asc') {
      next = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      next = [...filtered].sort((a, b) => b.price - a.price);
    }
    return next.slice(0, FEATURED_LIMIT);
  }, [category, sort, stock]);

  return (
    <section id="featured-cars" className={styles.section} aria-labelledby="featured-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>Hot in Kondhwa</p>
            <h2 id="featured-heading">Handpicked cars for you</h2>
            <p className={styles.subtitle}>
              Large photos, clear on-road price, and EMI hints — tap a card to see full details
              and book a visit.
            </p>
          </div>
          <Link className={styles.viewAll} to="/cars">
            View all {stock.length} cars
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Body type">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={category === item ? styles.tabActive : styles.tab}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className={styles.sort}>
            <span className="sr-only">Sort by price</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as PriceSort)}
              aria-label="Sort by price"
            >
              <option value="none">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>

        {cars.length > 0 ? (
          <div
            className={`${styles.carTrackShell} mobile-scroll-bleed mobile-scroll-bleed--wide`}
            tabIndex={0}
            role="region"
            aria-label="Featured cars — scroll horizontally on mobile"
          >
            <div className={`${styles.grid} mobile-scroll-bleed__track`} role="list">
              {cars.map((car) => (
                <div key={car.id} role="listitem">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className={styles.empty} role="status">
            No cars in this category right now.{' '}
            <Link to="/cars">Browse all stock</Link>.
          </p>
        )}

        <div className={styles.footerCta}>
          <Link to="/cars" className={styles.browseBtn}>
            Browse full inventory
          </Link>
        </div>
      </div>
    </section>
  );
}