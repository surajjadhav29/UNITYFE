import { useEffect, useState } from 'react';
import type { Car } from '../../../types/car.types';
import styles from '../../../pages/CarDetailsPage.module.css';

type ViewSlot = { src: string; label: string };

function buildViews(car: Car): ViewSlot[] {
  return [
    { src: car.image, label: 'Front' },
    { src: car.image.replace(/\.jpg$/i, '-side.jpg'), label: 'Side' },
    { src: car.image.replace(/\.jpg$/i, '-rear.jpg'), label: 'Rear' },
    { src: car.image.replace(/\.jpg$/i, '-cabin.jpg'), label: 'Interior' },
  ];
}

type CarDetailsGalleryProps = {
  car: Car;
};

export function CarDetailsGallery({ car }: CarDetailsGalleryProps) {
  const [view, setView] = useState(0);
  const views = buildViews(car);
  const activeView = views[view] ?? views[0];

  useEffect(() => {
    setView(0);
  }, [car.id]);

  return (
    <div className={styles.gallery}>
      <div className={styles.heroMedia}>
        <span className={styles.viewBadge}>{activeView.label} view</span>
        <img
          key={activeView.src}
          src={activeView.src}
          alt={`${car.brand} ${car.model}, ${activeView.label}`}
          fetchPriority={view === 0 ? 'high' : undefined}
          decoding="async"
        />
      </div>

      <div className={styles.thumbRail} role="tablist" aria-label="Car photos">
        {views.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={index === view}
            className={index === view ? styles.thumbBtnActive : styles.thumbBtn}
            onClick={() => setView(index)}
          >
            <span className={styles.thumbFrame}>
              <img src={item.src} alt="" loading="lazy" decoding="async" />
            </span>
            <span className={styles.thumbLabel}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}