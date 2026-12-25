import { useEffect, useMemo, useState } from 'react';
import type { Car } from '../../../types/car.types';
import styles from '../../../pages/CarDetailsPage.module.css';

type ViewSlot = { src: string; label: string };

function gallerySources(car: Car): string[] {
  const fromList = (car.images ?? []).map((src) => src.trim()).filter(Boolean);
  if (fromList.length) return fromList;
  if (car.image?.trim()) return [car.image.trim()];
  return [];
}

type CarDetailsGalleryProps = {
  car: Car;
};

export function CarDetailsGallery({ car }: CarDetailsGalleryProps) {
  const [view, setView] = useState(0);
  const views = useMemo<ViewSlot[]>(
    () =>
      gallerySources(car).map((src, index) => ({
        src,
        label: index === 0 ? 'Cover' : `Photo ${index + 1}`,
      })),
    [car],
  );
  const activeView = views[view] ?? views[0];

  useEffect(() => {
    setView(0);
  }, [car.id]);

  if (!views.length || !activeView) {
    return (
      <div className={styles.gallery}>
        <div className={styles.heroMedia}>
          <p className={styles.back}>Photos coming soon</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.heroMedia}>
        <span className={styles.viewBadge}>
          {views.length > 1 ? `${view + 1} / ${views.length}` : activeView.label}
        </span>
        <img
          key={activeView.src}
          src={activeView.src}
          alt={`${car.brand} ${car.model}, ${activeView.label}`}
          fetchPriority={view === 0 ? 'high' : undefined}
          decoding="async"
        />
      </div>

      {views.length > 1 ? (
        <div className={styles.thumbRail} role="tablist" aria-label="Car photos">
          {views.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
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
      ) : null}
    </div>
  );
}