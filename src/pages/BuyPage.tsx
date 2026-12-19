import {
  CarFront,
  ChevronDown,
  Clock3,
  Handshake,
  MapPin,
  Phone,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AvailableCars } from '../components/AvailableCars/AvailableCars';
import { BUSINESS } from '../data/business';
import { useWebsiteStock } from '../hooks/useWebsiteStock';
import type { BodyType, BudgetRange, FuelType } from '../types/car.types';
import { matchesBudget } from '../utils/format';
import '../styles/home-sections.css';
import styles from './BuyPage.module.css';

const QUICK_BUDGET: { value: BudgetRange; label: string; hint: string }[] = [
  { value: 'under-5', label: 'Under ₹5L', hint: 'First car picks' },
  { value: '5-10', label: '₹5 – 10L', hint: 'Family favourites' },
  { value: '10-15', label: '₹10 – 15L', hint: 'SUVs & sedans' },
  { value: '15-plus', label: '₹15L+', hint: 'Premium stock' },
];

const BODY_TILES: { type: BodyType; image: string; blurb: string }[] = [
  {
    type: 'Hatchback',
    image: '/images/cars/swift.jpg',
    blurb: 'City-friendly, easy to park',
  },
  {
    type: 'Sedan',
    image: '/images/cars/verna.jpg',
    blurb: 'Comfort for daily commutes',
  },
  {
    type: 'SUV',
    image: '/images/cars/creta.jpg',
    blurb: 'Space for family & highways',
  },
];

const BUY_STEPS = [
  {
    icon: Search,
    title: 'Shortlist from live stock',
    text: 'Filter by brand, budget, and fuel — every card shows year, km, and asking price.',
  },
  {
    icon: CarFront,
    title: 'Visit & test drive',
    text: 'Walk into Shreehans Nagar, inspect the car, and drive on Pune roads.',
  },
  {
    icon: Handshake,
    title: 'Deal with clarity',
    text: 'Agree price and papers at the yard with the Unity team beside you.',
  },
] as const;

const SMARTER_POINTS = [
  {
    title: 'Transparent condition',
    text: 'What you see online is what is on the yard — photos and specs match the car in front of you.',
  },
  {
    title: 'Fair, visible pricing',
    text: 'No hidden “portal fees”. The number on the card is where the conversation starts.',
  },
  {
    title: 'Paperwork in plain language',
    text: 'RC, insurance, and transfer steps explained before you pay — not after.',
  },
] as const;

const BUDGET_OPTIONS: { value: '' | BudgetRange; label: string }[] = [
  { value: '', label: 'Any budget' },
  { value: 'under-5', label: 'Under ₹5 lakh' },
  { value: '5-10', label: '₹5 – 10 lakh' },
  { value: '10-15', label: '₹10 – 15 lakh' },
  { value: '15-plus', label: '₹15 lakh+' },
];

const WHY_UNITY = [
  {
    image: '/images/buy-why/yard-inspection.jpg',
    objectPosition: 'center 40%',
    title: 'Yard inspection',
    text: 'See the car at Shreehans Nagar before you commit — engine, body, and cabin checked with you.',
  },
  {
    image: '/images/buy-why/clear-price.jpg',
    objectPosition: 'center',
    title: 'Clear asking price',
    text: 'Year, kilometres, and price on every card. Final numbers settled honestly at the showroom.',
  },
  {
    image: '/images/buy-why/paperwork.jpg',
    objectPosition: 'center',
    title: 'Clean paperwork',
    text: 'RC, insurance, and ownership history explained in person — no surprises after you visit.',
  },
  {
    image: '/images/buy-why/test-drive.jpg',
    objectPosition: 'center 35%',
    title: 'Local test drives',
    text: 'Drive on Pune roads from the Kondhwa yard when the car is available.',
  },
  {
    image: '/images/buy-why/emi-guidance.jpg',
    objectPosition: 'center',
    title: 'EMI guidance',
    text: 'Indicative monthly hints on listings so you can plan finance before you call.',
  },
  {
    image: '/images/buy-why/human-support.jpg',
    objectPosition: 'center 22%',
    title: 'Human support',
    text: `Call ${BUSINESS.phoneDisplay} or WhatsApp — real people at Unity, not a bot loop.`,
  },
] as const;

const BUY_FAQ = [
  {
    q: 'Can I book a test drive?',
    a: `Yes. Visit ${BUSINESS.address} or call ${BUSINESS.phoneDisplay} to schedule a drive for cars on the yard.`,
  },
  {
    q: 'How is the price decided?',
    a: 'Each listing shows an asking price based on year, kilometres, and condition. You confirm the final deal after inspection at the showroom.',
  },
  {
    q: 'Is finance available?',
    a: 'EMI figures on cards are indicative. The Unity team can point you to finance partners when you visit or call.',
  },
  {
    q: 'Who handles RC transfer?',
    a: 'The showroom team guides you through transfer steps and documents required for Maharashtra registration.',
  },
  {
    q: 'Can I exchange my old car?',
    a: 'Ask at the yard or use Sell Your Car online — the team will evaluate exchange when you visit Kondhwa.',
  },
] as const;

export function BuyPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const stock = useWebsiteStock();
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const brands = useMemo(() => {
    const set = new Set(stock.map((car) => car.brand));
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [stock]);

  const fuels = useMemo(
    () => [...new Set(stock.map((car) => car.fuelType))],
    [stock],
  );

  const [brand, setBrand] = useState(searchParams.get('brand') ?? '');
  const [model, setModel] = useState(searchParams.get('model') ?? '');
  const [budget, setBudget] = useState(searchParams.get('budget') ?? '');
  const [fuel, setFuel] = useState(searchParams.get('fuel') ?? '');
  const [transmission, setTransmission] = useState(
    searchParams.get('transmission') ?? '',
  );
  const [city, setCity] = useState(searchParams.get('city') ?? '');

  useEffect(() => {
    setBrand(searchParams.get('brand') ?? '');
    setModel(searchParams.get('model') ?? '');
    setBudget(searchParams.get('budget') ?? '');
    setFuel(searchParams.get('fuel') ?? '');
    setTransmission(searchParams.get('transmission') ?? '');
    setCity(searchParams.get('city') ?? '');
  }, [searchParams]);

  const models = useMemo(() => {
    const list = stock.filter(
      (car) => !brand || car.brand.toLowerCase() === brand.toLowerCase(),
    );
    const names = new Set<string>();
    for (const car of list) {
      names.add(car.model.split(/\s+/)[0] ?? car.model);
    }
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [brand, stock]);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (model) params.set('model', model);
    if (budget && budget !== 'any') params.set('budget', budget);
    if (fuel) params.set('fuel', fuel);
    if (transmission) params.set('transmission', transmission);
    if (city) params.set('city', city);
    const search = params.toString();
    navigate(search ? `/buy?${search}#available-cars` : '/buy#available-cars');
  }

  function clearFilters() {
    setBrand('');
    setModel('');
    setBudget('');
    setFuel('');
    setTransmission('');
    setCity('');
    navigate('/buy#available-cars');
  }

  function budgetCount(range: BudgetRange) {
    return stock.filter((car) => matchesBudget(car, range)).length;
  }

  function bodyCount(type: BodyType) {
    return stock.filter((car) => car.bodyType === type).length;
  }

  return (
    <div className={styles.page}>
      <section className={`${styles.hero} site-page-banner`}>
        <div className={styles.heroMedia} aria-hidden="true">
          <img src="/images/unity-motors-yard.png" alt="" />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.heroBadge}>Buy car</p>
          <h1>Find a used car you can actually trust</h1>
          <p className={styles.heroLead}>
            Every listing is from Unity&apos;s Kondhwa yard — inspected in person, priced
            clearly, and ready for a test drive when you visit.
          </p>
          <ul className={styles.heroTrust} aria-label="Showroom trust signals">
            <li>
              <Star size={15} fill="currentColor" aria-hidden />
              <strong>{BUSINESS.rating}</strong> Google · {BUSINESS.reviewCount} reviews
            </li>
            <li>
              <span className={styles.heroDot} aria-hidden />
              {stock.length} cars listed today
            </li>
            <li>
              <span className={styles.heroDot} aria-hidden />
              Kondhwa · Pune
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.filterSection} aria-labelledby="buy-filters-heading">
        <div className="container">
          <div className={styles.filterCard}>
            <button
              type="button"
              className={styles.filterToggle}
              aria-expanded={filtersOpen}
              aria-controls="buy-filter-panel"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal size={18} aria-hidden />
              <span id="buy-filters-heading">Search filters</span>
              <ChevronDown
                size={18}
                className={filtersOpen ? styles.chevronOpen : styles.chevron}
                aria-hidden
              />
            </button>

            {filtersOpen ? (
              <form
                id="buy-filter-panel"
                className={styles.filterForm}
                onSubmit={onSearch}
              >
                <label className={styles.field}>
                  <span>Brand</span>
                  <select
                    value={brand}
                    onChange={(e) => {
                      setBrand(e.target.value);
                      setModel('');
                    }}
                  >
                    <option value="">All brands</option>
                    {brands.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Model</span>
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    disabled={models.length === 0}
                  >
                    <option value="">All models</option>
                    {models.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Budget</span>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {BUDGET_OPTIONS.map((item) => (
                      <option key={item.label} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Fuel</span>
                  <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
                    <option value="">Any fuel</option>
                    {fuels.map((item) => (
                      <option key={item} value={item}>
                        {item as FuelType}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Transmission</span>
                  <select
                    value={transmission}
                    onChange={(e) => setTransmission(e.target.value)}
                  >
                    <option value="">Any</option>
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Area</span>
                  <select value={city} onChange={(e) => setCity(e.target.value)}>
                    <option value="">Pune &amp; nearby</option>
                    <option value="Pune">Pune</option>
                    <option value="Kondhwa">Kondhwa</option>
                    {BUSINESS.areas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>

                <div className={styles.filterActions}>
                  <button type="button" className={styles.clearBtn} onClick={clearFilters}>
                    Clear
                  </button>
                  <button type="submit" className={styles.searchBtn}>
                    <Search size={18} aria-hidden />
                    Search cars
                  </button>
                </div>
              </form>
            ) : null}
          </div>
        </div>
      </section>

      <section className={styles.quickSection} aria-labelledby="quick-browse-heading">
        <div className="container">
          <p className="home-section-kicker">Quick browse</p>
          <h2 id="quick-browse-heading" className="home-section-title">
            Jump in by budget or body style
          </h2>
          <div className={styles.quickBlock}>
            <p className={styles.quickLabel}>Popular budgets</p>
            <div className={styles.budgetPills}>
              {QUICK_BUDGET.map((item) => (
                <Link
                  key={item.value}
                  to={`/buy?budget=${item.value}#available-cars`}
                  className={styles.budgetPill}
                >
                  <strong>{item.label}</strong>
                  <span>
                    {budgetCount(item.value)} cars · {item.hint}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.styleTiles}>
            {BODY_TILES.map((tile) => (
              <Link
                key={tile.type}
                to={`/buy?type=${encodeURIComponent(tile.type)}#available-cars`}
                className={styles.styleTile}
              >
                <img src={tile.image} alt="" loading="lazy" />
                <div className={styles.styleTileCopy}>
                  <strong>{tile.type}</strong>
                  <span>
                    {bodyCount(tile.type)} in stock · {tile.blurb}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AvailableCars layout="buy" inventoryBase="/buy" />

      <section className={styles.stepsSection} aria-labelledby="buy-steps-heading">
        <div className="container">
          <p className="home-section-kicker">How buying works</p>
          <h2 id="buy-steps-heading" className="home-section-title">
            Three calm steps — no auction drama
          </h2>
          <p className={`home-section-lead ${styles.stepsLead}`}>
            From shortlist to keys, everything happens at the Kondhwa yard you can visit any day.
          </p>
          <ol className={styles.steps}>
            {BUY_STEPS.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepShape} aria-hidden />
                <span className={styles.stepNum}>{index + 1}</span>
                <span className={styles.stepIcon} aria-hidden>
                  <step.icon size={22} strokeWidth={1.75} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.whySection}>
        <div className="container">
          <p className={styles.sectionKicker}>Why Unity</p>
          <h2>Why buy your next car from Unity Auto Solution</h2>
          <p className={styles.sectionLead}>
            Showroom stock you can see, drive, and paper-check — with a local team in Kondhwa.
          </p>
          <ul className={styles.whyGrid}>
            {WHY_UNITY.map((item) => (
              <li key={item.title}>
                <article className={styles.whyCard}>
                  <div className={styles.whyMedia}>
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </div>
                  <div className={styles.whyBody}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.smarterSection} aria-labelledby="smarter-heading">
        <div className="container">
          <div className={styles.smarterGrid}>
            <div className={styles.smarterVisual}>
              <img src="/images/about/standing.jpg" alt="" loading="lazy" />
              <div className={styles.smarterBadge}>
                <strong>{BUSINESS.rating}</strong>
                <span>rated on Google</span>
              </div>
            </div>
            <div>
              <p className="home-section-kicker">A smarter buy</p>
              <h2 id="smarter-heading" className="home-section-title">
                Buying used should feel certain — not like a gamble
              </h2>
              <p className={`home-section-lead ${styles.smarterLead}`}>
                Unity is built for buyers who want to see, drive, and paper-check before they pay.
              </p>
              <ul className={styles.smarterList}>
                {SMARTER_POINTS.map((point) => (
                  <li key={point.title}>
                    <strong>{point.title}</strong>
                    <p>{point.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.visitSection} aria-labelledby="visit-heading">
        <div className={`container ${styles.visitPanel}`}>
          <div>
            <p className="home-section-kicker">Visit the yard</p>
            <h2 id="visit-heading" className="home-section-title">
              See your shortlist in person
            </h2>
            <p className={`home-section-lead ${styles.visitLead}`}>
              The fastest way to trust a used car is still to stand next to it at Shreehans Nagar.
            </p>
            <ul className={styles.visitFacts}>
              <li>
                <MapPin size={18} aria-hidden />
                <span>{BUSINESS.address}</span>
              </li>
              <li>
                <Clock3 size={18} aria-hidden />
                <span>{BUSINESS.hours}</span>
              </li>
              <li>
                <Phone size={18} aria-hidden />
                <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
              </li>
            </ul>
            <div className={styles.visitActions}>
              <a
                className={styles.visitPrimary}
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps
              </a>
              <a
                className={styles.visitSecondary}
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
          </div>
          <div className={styles.visitMap}>
            <iframe
              title="Unity Auto Solution on Google Maps"
              src={BUSINESS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className="container">
          <ul className={styles.stats}>
            <li>
              <strong>{BUSINESS.rating}</strong>
              <span>Google rating</span>
            </li>
            <li>
              <strong>{stock.length}+</strong>
              <span>Cars on site</span>
            </li>
            <li>
              <strong>Multi-point</strong>
              <span>Yard checks</span>
            </li>
            <li>
              <strong>{BUSINESS.hours}</strong>
              <span>Showroom hours</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="buy-faq-heading">
        <div className="container">
          <p className={styles.sectionKicker}>FAQ</p>
          <h2 id="buy-faq-heading">Everything buyers ask us</h2>
          <p className={styles.sectionLead}>
            Still unsure? Call or WhatsApp — we&apos;re one message away.
          </p>
          <div className={styles.faqList}>
            {BUY_FAQ.map((item, index) => {
              const expanded = faqOpen === index;
              return (
                <div
                  key={item.q}
                  className={expanded ? `${styles.faqItem} ${styles.faqItemOpen}` : styles.faqItem}
                >
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    aria-expanded={expanded}
                    onClick={() => setFaqOpen(expanded ? null : index)}
                  >
                    <span>{index + 1}</span>
                    {item.q}
                    <ChevronDown
                      size={18}
                      className={expanded ? styles.chevronOpen : styles.chevron}
                      aria-hidden
                    />
                  </button>
                  {expanded ? <p className={styles.faqAnswer}>{item.a}</p> : null}
                </div>
              );
            })}
          </div>
          <div className={styles.faqCta}>
            <a href={`tel:${BUSINESS.phoneTel}`} className={styles.primaryBtn}>
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.whatsapp}
              className={styles.secondaryBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <Link to="/sell" className={styles.secondaryBtn}>
              Sell your car
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}