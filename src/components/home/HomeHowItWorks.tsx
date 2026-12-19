import { CarFront, Handshake, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './HomeHowItWorks.module.css';

const STEPS = [
  {
    icon: Search,
    title: 'Browse inspected stock',
    text: 'Filter by budget, body type, and brand. Every car is listed with year, km, and fuel.',
  },
  {
    icon: CarFront,
    title: 'Visit & test drive',
    text: 'Come to the Kondhwa showroom, sit in the car, and take a drive when it suits you.',
  },
  {
    icon: Handshake,
    title: 'Close with clarity',
    text: 'Agree the deal at the yard with paperwork support — no opaque online checkout.',
  },
] as const;

export function HomeHowItWorks() {
  return (
    <section className={styles.section} aria-labelledby="how-heading">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className={styles.kicker}>How it works</p>
            <h2 id="how-heading">Three steps to your next car</h2>
          </div>
          <Link className={styles.link} to="/buy">
            Start browsing
          </Link>
        </div>
        <div
          className={`${styles.stepsShell} mobile-scroll-bleed`}
          tabIndex={0}
          role="region"
          aria-label="How it works — scroll horizontally on mobile"
        >
          <ol className={`${styles.steps} mobile-scroll-bleed__track`}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.shape} aria-hidden />
              <span className={styles.num}>{index + 1}</span>
              <span className={styles.icon} aria-hidden>
                <step.icon size={22} strokeWidth={1.75} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
