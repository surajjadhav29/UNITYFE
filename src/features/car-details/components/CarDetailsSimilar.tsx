import { CarCard } from '../../../components/AvailableCars/CarCard';
import type { Car } from '../../../types/car.types';
import styles from '../../../pages/CarDetailsPage.module.css';

type CarDetailsSimilarProps = {
  similar: Car[];
};

export function CarDetailsSimilar({ similar }: CarDetailsSimilarProps) {
  return (
    <div className={styles.similar}>
      <p className={styles.similarKicker}>More stock</p>
      <h2>Other cars you can browse</h2>
      <div className={styles.similarGrid}>
        {similar.map((item) => (
          <CarCard key={item.id} car={item} />
        ))}
      </div>
    </div>
  );
}