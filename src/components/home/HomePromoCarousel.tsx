import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import styles from './HomePromoCarousel.module.css';

const PROMISES = [
  {
    id: 'verified',
    title: 'Verified Cars',
    text: 'Every car passes a multi-point inspection.',
    image: '/images/promise/verified.jpg',
    objectPosition: 'center',
  },
  {
    id: 'dealers',
    title: 'Trusted Dealers',
    text: 'Only rated, background-checked partners.',
    image: '/images/promise/dealers.jpg',
    objectPosition: 'center',
  },
  {
    id: 'price',
    title: 'Best Price',
    text: 'Live market pricing with zero hidden charges.',
    image: '/images/promise/price.jpg',
    objectPosition: 'center',
  },
  {
    id: 'finance',
    title: 'Instant Finance',
    text: 'Approval in 60 seconds, money in 24 hours.',
    image: '/images/promise/finance.jpg',
    objectPosition: 'center',
  },
  {
    id: 'payments',
    title: 'Secure Payments',
    text: 'Escrow-protected, RBI-compliant transfers.',
    image: '/images/promise/payments.jpg',
    objectPosition: 'center',
  },
  {
    id: 'documentation',
    title: 'Fast Documentation',
    text: 'RC transfer handled end-to-end by us.',
    image: '/images/promise/documentation.jpg',
    objectPosition: 'center',
  },
  {
    id: 'support',
    title: '24x7 Support',
    text: 'Real humans on call, chat and WhatsApp.',
    image: '/images/promise/support.jpg',
    objectPosition: 'center 20%',
  },
] as const;

function useSliderMode() {
  const [slider, setSlider] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)');
    const update = () => setSlider(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return slider;
}

function PromiseCard({
  item,
}: {
  item: (typeof PROMISES)[number];
}) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={item.image}
          alt=""
          loading="lazy"
          style={{ objectPosition: item.objectPosition }}
        />
      </div>
      <div className={styles.body}>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </article>
  );
}

export function HomePromoCarousel() {
  const sliderMode = useSliderMode();
  const visible = 1;
  const maxIndex = Math.max(PROMISES.length - visible, 0);
  const [index, setIndex] = useState(0);

  const viewportStyle = useMemo(
    () => ({ '--visible': visible }) as CSSProperties,
    [],
  );

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex, sliderMode]);

  useEffect(() => {
    if (!sliderMode) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [maxIndex, sliderMode]);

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
    <section className={styles.section} aria-labelledby="unity-promise-heading">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.kicker}>The Unity promise</p>
          <h2 id="unity-promise-heading">Buy with confidence</h2>
        </header>

        {sliderMode ? (
          <div className={styles.panel}>
            <div className={styles.slider}>
              <button
                type="button"
                className={`${styles.arrow} ${styles.prev}`}
                aria-label="Previous promise"
                onClick={() => show(index - 1)}
              >
                <ChevronLeft size={20} strokeWidth={2.25} />
              </button>

              <div
                className={styles.viewport}
                style={viewportStyle}
                aria-live="polite"
              >
                <ul
                  className={styles.track}
                  style={{ transform: `translateX(-${index * step}%)` }}
                >
                  {PROMISES.map((item) => (
                    <li key={item.id} className={styles.slide}>
                      <PromiseCard item={item} />
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                aria-label="Next promise"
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
                  aria-label={`Show promise ${dotIndex + 1} of ${maxIndex + 1}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                  onClick={() => show(dotIndex)}
                />
              ))}
            </div>
          </div>
        ) : (
          <ul className={styles.grid}>
            {PROMISES.map((item) => (
              <li key={item.id}>
                <PromiseCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}