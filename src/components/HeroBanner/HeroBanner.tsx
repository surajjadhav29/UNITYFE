import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { useWebsiteStock } from '../../hooks/useWebsiteStock';
import type { BudgetRange, Car } from '../../types/car.types';
import styles from './HeroBanner.module.css';

const BUDGET_OPTIONS: { value: BudgetRange; label: string }[] = [
  { value: 'any', label: 'Any budget' },
  { value: 'under-5', label: 'Under ₹5L' },
  { value: '5-10', label: '₹5 – 10L' },
  { value: '10-15', label: '₹10 – 15L' },
  { value: '15-plus', label: '₹15L+' },
];

const ROTATE_MS = 6000;

interface FeaturedPick {
  id: string;
  image: string;
  title: string;
  shortTitle: string;
  meta: string;
  href: string;
}

function featuredFromStock(stock: Car[]): FeaturedPick[] {
  if (stock.length === 0) return FALLBACK_PICKS;
  return stock.slice(0, 4).map((car) => ({
    id: car.id,
    image: car.image,
    title: `${car.year} ${car.brand} ${car.model}`,
    shortTitle: car.model.split(' ')[0] ?? car.model,
    meta: `${car.fuelType} · ${car.transmission}`,
    href: `/cars/${car.id}`,
  }));
}

const FALLBACK_PICKS: FeaturedPick[] = [
  {
    id: 'creta',
    image: '/images/cars/creta.jpg',
    title: '2020 Hyundai Creta',
    shortTitle: 'Creta',
    meta: 'Petrol · Automatic',
    href: '/cars',
  },
  {
    id: 'verna',
    image: '/images/cars/verna.jpg',
    title: '2021 Hyundai Verna',
    shortTitle: 'Verna',
    meta: 'Petrol · Automatic',
    href: '/cars',
  },
  {
    id: 'swift',
    image: '/images/cars/swift.jpg',
    title: '2019 Maruti Swift',
    shortTitle: 'Swift',
    meta: 'Petrol · Manual',
    href: '/cars',
  },
];

export function HeroBanner() {
  const stock = useWebsiteStock();
  const picks = useMemo(() => featuredFromStock(stock), [stock]);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [query, setQuery] = useState('');
  const [budget, setBudget] = useState<BudgetRange>('any');
  const navigate = useNavigate();

  const active = picks[index] ?? picks[0];

  useEffect(() => {
    setIndex(0);
    setProgress(0);
  }, [picks.length]);

  useEffect(() => {
    const href = picks[0]?.image;
    if (!href) return;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = href;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [picks[0]?.image]);

  useEffect(() => {
    const step = 50;
    const tick = window.setInterval(() => {
      setProgress((p) => {
        const next = p + (step / ROTATE_MS) * 100;
        if (next >= 100) {
          setIndex((i) => (i + 1) % picks.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(tick);
  }, [picks.length, index]);

  function selectPick(i: number) {
    setIndex(i);
    setProgress(0);
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (budget !== 'any') params.set('budget', budget);
    const search = params.toString();
    navigate(search ? `/cars?${search}` : '/cars');
  }

  return (
    <section
      className={`${styles.hero} site-page-banner`}
      aria-labelledby="hero-heading"
    >
      <div className={styles.atmosphere} aria-hidden>
        <span className={styles.orbA} />
        <span className={styles.orbB} />
        <span className={styles.gridLines} />
        <span className={styles.grain} />
      </div>

      <div className={styles.bgYard} aria-hidden>
        <img
          src="/images/unity-motors-yard.png"
          alt=""
          className={styles.yardPhoto}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <span className={styles.yardPin}>
          <MapPin size={14} aria-hidden />
          Live from Kondhwa yard
        </span>
      </div>
      <div className={styles.bgPanel} aria-hidden />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.watermark} aria-hidden>
            UNITY
          </p>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden />
            Kondhwa showroom · Pune
          </p>

          <h1 id="hero-heading" className={styles.headline}>
            The used-car yard
            <span className={styles.headlineLine}> you can walk into.</span>
          </h1>

          <p className={styles.lead}>
            Not a faceless listing site — real cars, clear prices, and test drives at{' '}
            {BUSINESS.address.split(',')[0]}.
          </p>

          <ul className={styles.stats}>
            <li>
              <strong>{BUSINESS.rating}</strong>
              <span>Google rating</span>
            </li>
            <li>
              <strong>{stock.length}+</strong>
              <span>Cars in stock</span>
            </li>
            <li>
              <strong>10:30–8:30</strong>
              <span>Open daily</span>
            </li>
          </ul>

          <div className={styles.ctaRow}>
            <Link to="/cars" className={styles.primaryBtn}>
              Explore stock
            </Link>
            <Link to="/sell" className={styles.secondaryBtn}>
              Sell your car
            </Link>
          </div>
        </div>

        <div className={styles.showcase} aria-live="polite">
          <div className={styles.frameGlow} aria-hidden />
          <article className={styles.featureCard}>
            <div className={styles.featureFrame}>
              <span className={styles.featureNotch} aria-hidden />
              <div className={styles.progressTrack} aria-hidden>
                <span
                  className={styles.progressFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className={styles.featureMedia}>
                {picks.map((pick, i) => (
                  <img
                    key={pick.id}
                    src={pick.image}
                    alt={i === index ? pick.title : ''}
                    className={i === index ? styles.carPhotoActive : styles.carPhoto}
                    loading={i === index && index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={i === index && index === 0 ? 'high' : undefined}
                  />
                ))}
              </div>
              <div className={styles.featureBody}>
                <p className={styles.featureLabel}>On the yard today</p>
                <h2 className={styles.featureTitle}>{active.title}</h2>
              <p className={styles.featureMeta}>{active.meta}</p>
              <Link to={active.href} className={styles.featureLink}>
                  View this car
                  <ArrowUpRight size={18} aria-hidden />
                </Link>
              </div>
            </div>
          </article>

          <div className={styles.thumbRail} role="tablist" aria-label="Featured cars">
            {picks.map((pick, i) => (
              <button
                key={pick.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={pick.title}
                className={i === index ? styles.thumbActive : styles.thumb}
                onClick={() => selectPick(i)}
              >
                <img src={pick.image} alt="" />
                <span>{pick.shortTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`container ${styles.searchDock}`}>
        <p className={styles.searchKicker}>Quick find</p>
        <div className={styles.searchShell}>
          <form className={styles.searchBar} onSubmit={onSearch} aria-label="Search cars">
            <label className={styles.searchInput}>
              <Search size={18} className={styles.searchIcon} aria-hidden />
              <span className="sr-only">Model or brand</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand or model"
              />
            </label>
            <div className={styles.budgetWrap}>
              <span className={styles.budgetCaption} id="hero-budget-label">
                Budget
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value as BudgetRange)}
                aria-labelledby="hero-budget-label"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className={styles.searchGo}>
              Find cars
            </button>
          </form>
        </div>
      </div>

      <div className={styles.wave} aria-hidden>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
          <path
            d="M0,32 C240,8 480,48 720,28 C960,8 1200,44 1440,24 L1440,56 L0,56 Z"
            fill="var(--color-bg)"
          />
        </svg>
      </div>
    </section>
  );
}