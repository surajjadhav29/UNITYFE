import { Fuel, Gauge, MapPin, Settings2, Users } from 'lucide-react';
import type { Car } from '../../../types/car.types';
import { formatEmiFromPrice, formatINR, formatKilometres } from '../../../utils/format';
import { ownerLabel } from '../utils/ownerLabel';
import styles from '../../../pages/CarDetailsPage.module.css';

type CarDetailsMetaHeaderProps = {
  car: Car;
  title: string;
};

export function CarDetailsMetaHeader({ car, title }: CarDetailsMetaHeaderProps) {
  const highlights = [
    { label: formatKilometres(car.kilometres), icon: Gauge },
    { label: car.fuelType, icon: Fuel },
    { label: car.transmission, icon: Settings2 },
    { label: ownerLabel(car.owners), icon: Users },
  ];

  return (
    <div className={styles.detailsMeta}>
      <header className={styles.titleRow}>
        <div className={styles.titleCopy}>
          <p className={styles.kicker}>{car.bodyType}</p>
          <h1>{title}</h1>
          <p className={styles.place}>
            <MapPin size={15} strokeWidth={2.25} aria-hidden />
            {car.location}
          </p>
        </div>
        <div className={styles.priceBlock}>
          <p className={styles.priceLabel}>On-road asking price</p>
          <p className={styles.price}>{formatINR(car.price)}</p>
          <p className={styles.priceEmi}>EMI from {formatEmiFromPrice(car.price)}*</p>
        </div>
      </header>

      <ul className={styles.highlights}>
        {highlights.map((item) => (
          <li key={item.label}>
            <span className={styles.highlightIcon} aria-hidden="true">
              <item.icon size={18} strokeWidth={2} />
            </span>
            <span className={styles.highlightText}>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}