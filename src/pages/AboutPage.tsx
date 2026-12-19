import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { About } from '../components/About/About';
import { AboutStories } from '../components/AboutStories/AboutStories';
import { CTA } from '../components/CTA/CTA';
import { WhyChooseUs } from '../components/WhyChooseUs/WhyChooseUs';
import { HomeHooterBackdrop } from '../components/home/HomeHooterBackdrop';
import { BUSINESS } from '../data/business';
import '../styles/home-hooter-backdrop.css';
import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <div className={styles.page}>
      <section
        className={`${styles.aboutBanner} site-page-banner`}
        aria-label="About Unity Auto Solution"
      >
        <div className="container">
          <div className={styles.aboutBannerInner}>
            <p className={styles.kicker}>About us</p>
            <h1 className={styles.title}>Unity Auto Solution</h1>
            <p className={styles.lead}>
              We are a used-car dealer at Shreehans Nagar, Kondhwa, Pune. Visit the yard, see the
              cars in person, and talk to our team — or browse listings here before you come.
            </p>
            <p className={styles.meta}>
              <span>{BUSINESS.rating} on Google</span>
              <span aria-hidden>·</span>
              <span>{BUSINESS.hours}</span>
              <span aria-hidden>·</span>
              <span>{BUSINESS.phoneDisplay}</span>
            </p>
            <div className={styles.actions}>
              <Link className={styles.btnPrimary} to="/buy">
                Browse cars
                <ArrowRight size={18} aria-hidden />
              </Link>
              <a className={styles.btnGhost} href={`tel:${BUSINESS.phoneTel}`}>
                <Phone size={17} aria-hidden />
                Call showroom
              </a>
              <a
                className={styles.btnGhost}
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={17} aria-hidden />
                Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="home-hooter-surface">
        <HomeHooterBackdrop />
        <div className="home-hooter-surface__inner">
          <About />
          <AboutStories />
          <WhyChooseUs />
          <CTA />
        </div>
      </div>
    </div>
  );
}