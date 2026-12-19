import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import styles from './HomeSellBand.module.css';

export function HomeSellBand() {
  return (
    <section className={styles.section} aria-labelledby="sell-band-heading">
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.kicker}>Sell with Unity</p>
          <h2 id="sell-band-heading">Get a fair conversation for your car</h2>
          <p className={styles.text}>
            Share brand, year, and kilometres — then talk to the Kondhwa team at{' '}
            {BUSINESS.phoneDisplay}. Instant online quote energy, local showroom trust.
          </p>
        </div>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/sell">
            Sell your car
          </Link>
          <a className={styles.secondary} href={`tel:${BUSINESS.phoneTel}`}>
            Call showroom
          </a>
        </div>
      </div>
    </section>
  );
}
