import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BUSINESS } from '../../data/business';
import styles from './CustomerReviews.module.css';

const REVIEWS = [
  {
    name: 'Amit',
    place: 'Kondhwa',
    text: 'Clear asking price on the car I liked — no drama, just a proper showroom visit.',
  },
  {
    name: 'Neha',
    place: 'NIBM',
    text: 'WhatsApp reply the same day, then I saw the car at Shreehans Nagar myself.',
  },
  {
    name: 'Rahul',
    place: 'Undri',
    text: 'Test-drove a hatchback before deciding. Felt like buying with eyes open.',
  },
  {
    name: 'Sneha',
    place: 'Katraj',
    text: 'Easy to find, and the car I asked about was actually there on the yard.',
  },
  {
    name: 'Vikram',
    place: 'Bibwewadi',
    text: 'They walked me through papers and price without a long sales pitch.',
  },
  {
    name: 'Pooja',
    place: 'Mohammadwadi',
    text: 'Called about a sedan — quick reply with hours, then a clean visit.',
  },
  {
    name: 'Imran',
    place: 'Ganga Dham',
    text: 'Straightforward. Looked at the car first, talked deal second.',
  },
  {
    name: 'Kavita',
    place: 'Kondhwa',
    text: 'Helpful on the phone, and the yard had options I could compare in person.',
  },
] as const;

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function avatarTone(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hues = [222, 248, 210, 268, 340, 185];
  return hues[Math.abs(hash) % hues.length];
}

function useVisibleCount() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 800px)');
    const medium = window.matchMedia('(max-width: 1100px)');
    const update = () => {
      if (narrow.matches) setCount(1);
      else if (medium.matches) setCount(2);
      else setCount(3);
    };
    update();
    narrow.addEventListener('change', update);
    medium.addEventListener('change', update);
    return () => {
      narrow.removeEventListener('change', update);
      medium.removeEventListener('change', update);
    };
  }, []);

  return count;
}

export function CustomerReviews() {
  const visible = useVisibleCount();
  const maxIndex = Math.max(REVIEWS.length - visible, 0);
  const [index, setIndex] = useState(0);

  const viewportStyle = useMemo(
    () => ({ '--visible': visible }) as CSSProperties,
    [visible],
  );

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [maxIndex]);

  function show(next: number) {
    if (next < 0) {
      setIndex(maxIndex);
      return;
    }
    if (next > maxIndex) {
      setIndex(0);
      return;
    }
    setIndex(next);
  }

  const step = 100 / visible;

  return (
    <section className={styles.section} aria-labelledby="reviews-heading">
      <div className="container">
        <header className={styles.head}>
          <div className={styles.headCopy}>
            <p className={styles.kicker}>Buyer stories</p>
            <h2 id="reviews-heading">Real visits, real feedback</h2>
            <p className={styles.lead}>
              Short notes from Pune buyers who walked into the Kondhwa yard — not scripted ads.
            </p>
          </div>
          <a
            className={styles.ratingChip}
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.ratingStars} aria-hidden="true">
              <Star size={14} fill="currentColor" />
              <strong>{BUSINESS.rating}</strong>
            </span>
            <span className={styles.ratingMeta}>
              {BUSINESS.reviewCount} reviews on Google
            </span>
          </a>
        </header>

        <div className={styles.panel}>
          <div className={styles.slider}>
            <button
              type="button"
              className={`${styles.arrow} ${styles.prev}`}
              aria-label="Previous reviews"
              onClick={() => show(index - 1)}
            >
              <ChevronLeft size={20} strokeWidth={2.25} />
            </button>

            <div className={styles.viewport} style={viewportStyle} aria-live="polite">
              <div
                className={styles.track}
                style={{ transform: `translateX(-${index * step}%)` }}
              >
                {REVIEWS.map((item) => {
                  const tone = avatarTone(item.name);
                  return (
                    <article key={`${item.name}-${item.place}`} className={styles.slide}>
                      <div
                        className={styles.card}
                        style={
                          {
                            '--avatar-hue': tone,
                          } as CSSProperties
                        }
                      >
                        <div className={styles.shape} aria-hidden="true" />
                        <Quote className={styles.quoteIcon} size={28} strokeWidth={1.5} aria-hidden />
                        <div className={styles.stars} aria-hidden="true">
                          {Array.from({ length: 5 }, (_, star) => (
                            <Star key={star} size={14} fill="currentColor" strokeWidth={0} />
                          ))}
                        </div>
                        <p className={styles.quote}>&ldquo;{item.text}&rdquo;</p>
                        <div className={styles.author}>
                          <span className={styles.avatar} aria-hidden="true">
                            {initials(item.name)}
                          </span>
                          <div className={styles.authorText}>
                            <h3>{item.name}</h3>
                            <span className={styles.place}>
                              <MapPin size={13} strokeWidth={2.25} aria-hidden />
                              {item.place}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label="Next reviews"
              onClick={() => show(index + 1)}
            >
              <ChevronRight size={20} strokeWidth={2.25} />
            </button>
          </div>

          <div className={styles.dots}>
            {Array.from({ length: maxIndex + 1 }, (_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                className={dotIndex === index ? styles.dotActive : styles.dot}
                aria-label={`Show reviews starting at ${dotIndex + 1}`}
                aria-current={dotIndex === index ? 'true' : undefined}
                onClick={() => show(dotIndex)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}