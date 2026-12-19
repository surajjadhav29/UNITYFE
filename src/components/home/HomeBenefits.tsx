import styles from './HomeBenefits.module.css';

const BENEFITS = [
  {
    image: '/images/home-benefits/showroom-checked.jpg',
    objectPosition: 'center 40%',
    title: 'Showroom-checked cars',
    text: 'Every listing is one you can see and drive at Kondhwa before you decide.',
  },
  {
    image: '/images/home-benefits/clear-price.jpg',
    objectPosition: 'center',
    title: 'Clear asking price',
    text: 'No endless haggling theatre — price is on the card, conversation starts honest.',
  },
  {
    image: '/images/home-benefits/papers.jpg',
    objectPosition: 'center',
    title: 'Papers you can verify',
    text: 'RC, insurance, and ownership details explained at the yard — not buried online.',
  },
  {
    image: '/images/home-benefits/kondhwa-hub.png',
    objectPosition: 'center',
    title: 'Local Kondhwa hub',
    text: 'Shreehans Nagar showroom for Pune buyers who want to visit, not guess.',
  },
] as const;

export function HomeBenefits() {
  return (
    <section className={styles.section} aria-labelledby="benefits-heading">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.kicker}>Why Unity</p>
          <h2 id="benefits-heading">Buying used should feel certain</h2>
          <p className={styles.lead}>
            The same clarity you expect from large online dealers — with a local Kondhwa yard you
            can walk into.
          </p>
        </div>
        <ul className={styles.grid}>
          {BENEFITS.map((item) => (
            <li key={item.title} className={styles.item}>
              <div className={styles.media}>
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.objectPosition }}
                />
              </div>
              <div className={styles.body}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}