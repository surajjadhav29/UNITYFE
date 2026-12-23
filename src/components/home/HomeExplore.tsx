import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import { BUSINESS } from '../../data/business';
import { bodyTypeExploreTiles } from '../../utils/bodyTypeFromStock';
import styles from './HomeExplore.module.css';

export function HomeExplore() {
  const stock = useWebsiteStock();
  const bodyCards = useMemo(() => bodyTypeExploreTiles(stock, 'home'), [stock]);
  const brands = [...new Set(stock.map((c) => c.brand))].sort().slice(0, 8);

  return (
    <section className={styles.section} aria-labelledby="explore-heading">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.kicker}>Explore</p>
          <h2 id="explore-heading">Find cars by style &amp; brand</h2>
        </div>

        <div className={styles.bodyGrid}>
          {bodyCards.map((item) => (
            <Link
              key={item.type}
              to={`/cars?type=${encodeURIComponent(item.type)}`}
              className={styles.bodyCard}
            >
              {item.image ? <img src={item.image} alt="" loading="lazy" /> : null}
              <div className={styles.bodyCopy}>
                <strong>{item.type}</strong>
                <span>{item.blurb}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.brandsBlock}>
          <h3>Popular brands in stock</h3>
          <div className={styles.brands}>
            {brands.map((brand) => (
              <Link key={brand} to={`/cars?q=${encodeURIComponent(brand)}`}>
                {brand}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.areas}>
          <h3>Serving Kondhwa &amp; nearby</h3>
          <div className={styles.areaChips}>
            {BUSINESS.areas.map((area) => (
              <Link key={area} to={`/cars?q=${encodeURIComponent(area)}`}>
                {area}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
