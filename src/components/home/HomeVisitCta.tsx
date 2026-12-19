import { Clock3, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import styles from './HomeVisitCta.module.css';

export function HomeVisitCta() {
  return (
    <section className={styles.section} aria-labelledby="visit-heading">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.kicker}>Visit the yard</p>
          <h2 id="visit-heading">Come see the cars in person</h2>
          <p className={styles.lead}>
            Unity Motors is a walk-in showroom — the best way to trust a used car is still to
            stand next to it.
          </p>
          <ul className={styles.facts}>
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
          <div className={styles.actions}>
            <a className={styles.primary} href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">
              Open in Maps
            </a>
            <a className={styles.secondary} href={BUSINESS.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
        <div className={styles.mapWrap}>
          <iframe
            title="Unity Auto Solution on Google Maps"
            src={BUSINESS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
