import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  IndianRupee,
  Laptop,
  Phone,
  Sparkles,
  Star,
  Timer,
} from 'lucide-react';
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { submitPublicSellLead } from '../api/publicLeadsApi';
import { useWebsiteStock } from '../hooks/useWebsiteStock';
import { HomeHooterBackdrop } from '../components/home/HomeHooterBackdrop';
import '../styles/home-sections.css';
import '../styles/home-hooter-backdrop.css';
import styles from './SellPage.module.css';

const HERO_BENEFITS = [
  'Get home inspection free',
  'Best resale price guaranteed',
  'Hassle-free documentation',
  'Payment before pickup',
] as const;

const HOW_STEPS = [
  {
    step: 1,
    theme: 'howPink',
    icon: Laptop,
    title: 'Share Your Car Details',
    text: 'Enter your registration number or fill in the details manually.',
  },
  {
    step: 2,
    theme: 'howPurple',
    icon: Calendar,
    title: 'Free Home Inspection',
    text: 'Our expert inspects your car at your doorstep, at a time that suits you.',
  },
  {
    step: 3,
    theme: 'howGreen',
    icon: IndianRupee,
    title: 'Get Paid, Then Pickup',
    text: 'Accept the best price and the money reaches you before we pick up your car.',
  },
] as const;

const WHY_STRIP = [
  {
    image: '/images/sell-why/transparent-offers.jpg',
    title: 'Transparent Offers',
  },
  {
    image: '/images/sell-why/doorstep-evaluation.jpg',
    title: 'Doorstep Evaluation',
  },
  {
    image: '/images/sell-why/paperwork.jpg',
    title: 'Hassle-free Paperwork',
  },
  {
    image: '/images/sell-why/dedicated-support.jpg',
    title: 'Dedicated Support',
  },
] as const;

const MORE_REASONS = [
  {
    theme: 'reasonPink',
    image: '/images/sell-why/fair-price.jpg',
    objectPosition: 'center',
    title: 'Fair & Market-Linked Price',
    text: 'Get the right value for your car.',
  },
  {
    theme: 'reasonPurple',
    image: '/images/sell-why/quick-convenient.jpg',
    objectPosition: 'center',
    title: 'Quick & Convenient',
    text: 'Complete the process in less time.',
  },
  {
    theme: 'reasonGreen',
    image: '/images/sell-why/no-hidden-charges.jpg',
    objectPosition: 'center',
    title: 'No Hidden Charges',
    text: 'What we quote is what you get.',
  },
  {
    theme: 'reasonPeach',
    image: '/images/sell-why/trusted-reliable.jpg',
    objectPosition: 'center 30%',
    title: 'Trusted & Reliable',
    text: 'A safe and transparent selling experience.',
  },
] as const;

const SELL_REVIEWS = [
  {
    name: 'Prakash',
    area: 'Kondhwa',
    text: 'Quoted a fair number for my hatchback — no pressure to sell that day.',
  },
  {
    name: 'Anita',
    area: 'NIBM',
    text: 'They walked me through RC transfer before I signed anything.',
  },
  {
    name: 'Sameer',
    area: 'Undri',
    text: 'Sold one car and bought another from the same yard. Simple.',
  },
] as const;

const SELL_FAQ = [
  {
    q: 'How do I get a price for my car?',
    a: 'Share your registration number or fill the form — then call or visit Kondhwa for a yard-based quote after inspection.',
  },
  {
    q: 'Is inspection really free?',
    a: 'Yes. Visiting the showroom for a valuation conversation is free. There is no online auction fee.',
  },
  {
    q: 'How and when will I get paid?',
    a: 'Payment mode and timing are agreed in writing at the yard before you hand over the car and keys.',
  },
  {
    q: 'What documents should I bring?',
    a: 'RC, valid insurance, PUC if applicable, ID proof, address proof, and loan NOC if the car was financed.',
  },
] as const;

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function SellPage() {
  const stock = useWebsiteStock();
  const stepsReveal = useReveal();
  const moreReveal = useReveal();
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const catalogBrands = useMemo(
    () => [...new Set(stock.map((car) => car.brand))].sort(),
    [stock],
  );

  async function onDetailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');
    setSubmitting(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = await submitPublicSellLead({
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      brand: String(data.get('brand') ?? '').trim(),
      year: String(data.get('year') ?? '').trim(),
      km: String(data.get('km') ?? '').trim(),
      fuel: String(data.get('fuel') ?? 'Petrol'),
      area: String(data.get('area') ?? '').trim(),
    });
    setSubmitting(false);
    if (!result.ok) {
      setFormError(result.message ?? 'Could not submit. Please call us instead.');
      return;
    }
    setSubmitted(true);
    form.reset();
  }

  return (
    <div className={styles.page}>
      <section
        className={`${styles.hero} site-page-banner`}
        aria-label="Sell your car"
      >
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 className={styles.title}>
                Sell your car in <span className={styles.titleAccent}>30 minutes</span>
              </h1>
              <p className={styles.introLead}>
                Book a free inspection at home or at our Kondhwa yard, get the best resale
                price, and get paid before we pick up your car.
              </p>
              <ul className={styles.benefitList}>
                {HERO_BENEFITS.map((item, index) => (
                  <li
                    key={item}
                    className={styles.benefitItem}
                    style={{ '--delay': `${index * 80}ms` } as CSSProperties}
                  >
                    <CheckCircle2 size={20} strokeWidth={2.25} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroArchGlow} aria-hidden />
              <div className={styles.heroArchFrame} aria-hidden />
              <div className={styles.heroArchClip} aria-hidden>
                <div className={styles.heroArchMedia}>
                  <img
                    className={styles.heroArchPhoto}
                    src="/images/sell/hero-man-keys.webp"
                    alt=""
                    width={1200}
                    height={800}
                    decoding="async"
                  />
                  <img
                    className={styles.heroKeyDangle}
                    src="/images/sell/hero-key-dangle.webp"
                    alt=""
                    width={91}
                    height={198}
                    decoding="async"
                  />
                </div>
              </div>
              <div className={styles.bannerRating}>
                <span className={styles.bannerRatingIcon} aria-hidden>
                  <Star size={20} fill="currentColor" />
                </span>
                <span className={styles.bannerRatingText}>
                  <strong>{BUSINESS.rating}</strong>
                  <span>
                    Seller rating · {BUSINESS.reviewCount}+ cars
                  </span>
                </span>
              </div>
              <div className={styles.bannerTimer}>
                <Timer size={34} strokeWidth={2} aria-hidden />
                <span className={styles.bannerTimerText}>
                  <span>Sell in</span>
                  <strong>30 Minutes</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="home-hooter-surface">
        <HomeHooterBackdrop />
        <div className="home-hooter-surface__inner">
      <section
        ref={stepsReveal.ref}
        className={
          stepsReveal.visible
            ? `${styles.howSection} ${styles.revealed}`
            : styles.howSection
        }
        aria-labelledby="sell-steps-heading"
      >
        <span className={styles.howDecorDots} aria-hidden />
        <span className={styles.howDecorRings} aria-hidden />
        <span className={styles.howDecorPlus} aria-hidden>
          +
        </span>
        <div className="container">
          <h2 id="sell-steps-heading" className={styles.howTitle}>
            How It <span>Works</span>
          </h2>
          <p className={styles.howSub}>Sell your car in 3 simple steps.</p>

          <ol className={styles.howTrack}>
            {HOW_STEPS.map((item, index) => (
              <Fragment key={item.step}>
                <li
                  className={styles.howStep}
                  style={{ '--step-delay': `${index * 100}ms` } as CSSProperties}
                >
                  <article className={`${styles.howCard} ${styles[item.theme]}`}>
                    <span className={styles.howNum}>{item.step}</span>
                    <div className={styles.howCardInner}>
                      <span className={styles.howIcon} aria-hidden>
                        <item.icon size={24} strokeWidth={1.75} />
                      </span>
                      <div className={styles.howCopy}>
                        <p className={styles.howKicker}>Step {item.step}</p>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </article>
                </li>
                {index < HOW_STEPS.length - 1 ? (
                  <li className={styles.howArrowCell} aria-hidden>
                    <span
                      className={`${styles.howArrow} ${styles[`howArrow${index + 1}`]}`}
                    />
                  </li>
                ) : null}
              </Fragment>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="sell-detail-form"
        className={`${styles.formSection} ${showForm ? styles.formSectionOpen : ''}`}
      >
        <div className="container">
          <div className={styles.formShell}>
            <div>
              <p className="home-section-kicker">Car details</p>
              <h2 className="home-section-title">Tell us about your car</h2>
              <p className="home-section-lead">
                Complete the form — our team receives it in the CRM and will call you back.
              </p>
            </div>
            {submitted ? (
              <div className={styles.successPanel} role="status">
                <Sparkles size={22} aria-hidden />
                <h3>Request received</h3>
                <p>
                  Call <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a> or
                  WhatsApp so the showroom can confirm your valuation visit.
                </p>
                <a
                  className={styles.priceBtn}
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form className={styles.detailForm} onSubmit={onDetailSubmit}>
                {formError ? (
                  <p className={styles.formError} role="alert">
                    {formError}
                  </p>
                ) : null}
                <label>
                  Your name
                  <input name="name" required autoComplete="name" />
                </label>
                <label>
                  Mobile number
                  <input name="phone" required autoComplete="tel" />
                </label>
                <div className={styles.formRow}>
                  <label>
                    Brand
                    <input
                      name="brand"
                      required
                      defaultValue=""
                      placeholder="Hyundai"
                      list="unity-sell-brands"
                    />
                  </label>
                  <label>
                    Year
                    <input name="year" type="number" min={1995} max={2026} required />
                  </label>
                </div>
                <datalist id="unity-sell-brands">
                  {catalogBrands.map((brand) => (
                    <option key={brand} value={brand} />
                  ))}
                </datalist>
                <div className={styles.formRow}>
                  <label>
                    Kilometres
                    <input name="km" type="number" min={0} required />
                  </label>
                  <label>
                    Fuel
                    <select name="fuel" defaultValue="Petrol">
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>CNG</option>
                      <option>Electric</option>
                    </select>
                  </label>
                </div>
                <label>
                  Area in Pune
                  <input name="area" defaultValue="Kondhwa" required />
                </label>
                <button type="submit" className={styles.priceBtn} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Save & request callback'}
                  <ArrowRight size={18} aria-hidden />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className={styles.whyStripSection} aria-labelledby="why-strip-heading">
        <a
          href="#sell-detail-form"
          className={styles.inspectFab}
          onClick={(e) => {
            e.preventDefault();
            setShowForm(true);
            document.getElementById('sell-detail-form')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
        >
          Book free inspection
        </a>
        <div className="container">
          <div className={styles.whyStripPanel}>
            <h2 id="why-strip-heading" className={styles.whyStripTitle}>
              Why Sell Your Car with <span>Unity</span>?
            </h2>
            <ul className={styles.whyStrip}>
              {WHY_STRIP.map((item) => (
                <li key={item.title}>
                  <span className={styles.whyStripIcon} aria-hidden>
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className={styles.whyStripLabel}>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        ref={moreReveal.ref}
        className={
          moreReveal.visible
            ? `${styles.moreReasonsSection} ${styles.revealed}`
            : styles.moreReasonsSection
        }
        aria-labelledby="more-reasons-heading"
      >
        <span className={styles.moreDecorWave} aria-hidden />
        <span className={styles.moreDecorTri} aria-hidden />
        <span className={styles.moreDecorDots} aria-hidden />
        <div className="container">
          <h2 id="more-reasons-heading" className={styles.moreTitle}>
            More Reasons to <span>Choose Unity</span>
          </h2>
          <p className={styles.moreSub}>A fair price, a quick process and no surprises.</p>
          <ul className={styles.moreGrid}>
            {MORE_REASONS.map((item, index) => (
              <li
                key={item.title}
                style={{ '--step-delay': `${index * 80}ms` } as CSSProperties}
              >
                <article className={`${styles.moreCard} ${styles[item.theme]}`}>
                  <div className={styles.moreMedia}>
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </div>
                  <div className={styles.moreBody}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.reviewsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>What sellers say</h2>
          <p className={styles.sectionSub}>Notes from Pune owners who sold or traded at the yard.</p>
          <ul className={styles.reviewGrid}>
            {SELL_REVIEWS.map((item) => (
              <li key={item.name}>
                <article className={styles.reviewCard}>
                  <div className={styles.reviewStars} aria-hidden>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p>&ldquo;{item.text}&rdquo;</p>
                  <strong>{item.name}</strong>
                  <span>{item.area}</span>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="sell-faq-heading">
        <div className="container">
          <h2 id="sell-faq-heading" className={styles.sectionTitle}>
            Frequently asked <span>questions</span>
          </h2>
          <p className={styles.sectionSub}>Have doubts? We&apos;ve got you covered.</p>
          <div className={styles.faqList}>
            {SELL_FAQ.map((item, index) => {
              const expanded = faqOpen === index;
              return (
                <div
                  key={item.q}
                  className={expanded ? `${styles.faqItem} ${styles.faqItemOpen}` : styles.faqItem}
                >
                  <button
                    type="button"
                    className={styles.faqBtn}
                    aria-expanded={expanded}
                    onClick={() => setFaqOpen(expanded ? null : index)}
                  >
                    {item.q}
                    <ChevronDown
                      className={expanded ? styles.chevronOpen : styles.chevron}
                      size={18}
                      aria-hidden
                    />
                  </button>
                  {expanded ? <p className={styles.faqAnswer}>{item.a}</p> : null}
                </div>
              );
            })}
          </div>
          <a className={styles.faqCall} href={`tel:${BUSINESS.phoneTel}`}>
            <Phone size={18} aria-hidden />
            Still have questions? Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      <section className={styles.areasSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Sell your car in your area</h2>
          <div className={styles.areaChips}>
            {BUSINESS.areas.map((area) => (
              <Link key={area} to={`/buy?q=${encodeURIComponent(area)}`}>
                Sell car near {area}
              </Link>
            ))}
            <Link to="/contact">Contact showroom</Link>
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={`container ${styles.finalInner}`}>
          <div>
            <h2>Ready to sell your car?</h2>
            <p>Visit Kondhwa or fill in your car details below for a yard valuation.</p>
          </div>
          <button
            type="button"
            className={styles.priceBtn}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Get best price
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}