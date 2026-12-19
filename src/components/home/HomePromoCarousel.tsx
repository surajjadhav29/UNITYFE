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

export function HomePromoCarousel() {
  return (
    <section className={styles.section} aria-labelledby="unity-promise-heading">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.kicker}>The Unity promise</p>
          <h2 id="unity-promise-heading">Buy with confidence</h2>
        </header>

        <p className={styles.scrollHint} aria-hidden="true">
          Swipe to explore
        </p>

        <div
          className={`${styles.trackShell} mobile-scroll-bleed`}
          tabIndex={0}
          role="region"
          aria-label="Buy with confidence — scroll horizontally on mobile"
        >
          <ul className={`${styles.grid} mobile-scroll-bleed__track`}>
            {PROMISES.map((item) => (
              <li key={item.id}>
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}