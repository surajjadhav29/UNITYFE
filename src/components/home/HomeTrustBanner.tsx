import { Star } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import styles from './HomeTrustBanner.module.css';

const TRUST_IMAGE = '/images/unity-motors-yard.png';

export function HomeTrustBanner() {
  const stock = useWebsiteStock();
  const areaCount = BUSINESS.areas.length;

  const stats = [
    { value: `${BUSINESS.reviewCount}+`, label: 'Google reviews' },
    { value: `${areaCount}+`, label: 'Pune neighbourhoods served' },
    { value: `${stock.length}+`, label: 'Cars listed at Kondhwa' },
  ] as const;

  return (
    <section className={styles.section} aria-labelledby="home-trust-heading">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.copy}>
            <div className={styles.ratingPill}>
              <Star size={16} fill="currentColor" aria-hidden />
              <span>
                <strong>{BUSINESS.rating}</strong> · {BUSINESS.reviewCount}+ on Google
              </span>
            </div>
            <h2 id="home-trust-heading" className={styles.headline}>
              Trusted by buyers across Kondhwa &amp; Pune
            </h2>
            <p className={styles.sub}>
              Visit our Shreehans Nagar yard — real stock, clear prices, and a team you can speak
              to in person.
            </p>
            <div className={styles.stats} role="list">
              {stats.map((item) => (
                <div key={item.label} className={styles.statItem} role="listitem">
                  <span className={styles.statValue}>{item.value}</span>
                  <span className={styles.statLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.visualFrame}>
              <img
                src={TRUST_IMAGE}
                alt="Unity Motors showroom and cars at the Kondhwa yard"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}