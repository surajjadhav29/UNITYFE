import { Link } from 'react-router-dom';
import type { Car } from '../../types/car.types';
import {
  formatEmiPerMonthLabel,
  formatKilometres,
  formatListPriceLakh,
  formatPriceLakh,
  transmissionShort,
} from '../../utils/format';
import styles from './CarCard.module.css';

interface CarCardProps {
  car: Car;
}

function titleParts(car: Car): { heading: string; variant: string } {
  const modelTokens = car.model.trim().split(/\s+/);
  const baseModel = modelTokens[0] ?? car.model;
  const fromModel = modelTokens.slice(1).join(' ');
  const variant =
    car.variant?.trim() ||
    fromModel ||
    `${transmissionShort(car.transmission)} ${car.fuelType}`.toUpperCase();
  const heading = `${car.year} ${car.brand} ${baseModel}`.replace(/\s+/g, ' ').trim();
  return { heading, variant: variant.toUpperCase() };
}

export function CarCard({ car }: CarCardProps) {
  const detailHref = `/cars/${car.id}`;
  const { heading, variant } = titleParts(car);
  const reg = car.registrationCode ?? 'MH';

  return (
    <article className={styles.card}>
      <div className={styles.mediaShell}>
        <Link to={detailHref} className={styles.media} aria-label={`View ${heading}`}>
          <img src={car.image} alt="" loading="lazy" />
        </Link>
        <Link to={detailHref} className={styles.stockBadge}>
          <span className={styles.stockIcon} aria-hidden />
          Unity assured stock
        </Link>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to={detailHref}>
            <span className={styles.titleMain}>{heading}</span>{' '}
            <span className={styles.titleVariant}>{variant}</span>
          </Link>
        </h3>

        <ul className={styles.specs} aria-label="Key specs">
          <li>{formatKilometres(car.kilometres)}</li>
          <li>{car.fuelType}</li>
          <li>{transmissionShort(car.transmission)}</li>
          <li>{reg}</li>
        </ul>

        <div className={styles.pricing}>
          <p className={styles.emi}>
            <span className={styles.emiLabel}>EMI</span> {formatEmiPerMonthLabel(car.price)}*
          </p>
          <div className={styles.priceCol}>
            <span className={styles.was}>{formatListPriceLakh(car.price)}</span>
            <span className={styles.price}>{formatPriceLakh(car.price)}</span>
          </div>
        </div>

        <p className={styles.inclusions}>Includes RC transfer &amp; more</p>
      </div>
    </article>
  );
}