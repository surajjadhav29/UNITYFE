import { CustomerReviews } from '../components/CustomerReviews/CustomerReviews';
import { FAQ } from '../components/FAQ/FAQ';
import { HeroBanner } from '../components/HeroBanner/HeroBanner';
import { HomeBenefits } from '../components/home/HomeBenefits';
import { HomeTrustBanner } from '../components/home/HomeTrustBanner';
import { HomePromoCarousel } from '../components/home/HomePromoCarousel';
import { HomeExplore } from '../components/home/HomeExplore';
import { HomeFeaturedCars } from '../components/home/HomeFeaturedCars';
import { HomeHowItWorks } from '../components/home/HomeHowItWorks';
import { HomeSellBand } from '../components/home/HomeSellBand';
import { HomeVisitCta } from '../components/home/HomeVisitCta';
import { HomeHooterBackdrop } from '../components/home/HomeHooterBackdrop';
import '../styles/home-sections.css';
import '../styles/home-hooter-backdrop.css';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.page}>
      <HeroBanner />
      <div className="home-hooter-surface">
        <HomeHooterBackdrop />
        <div className="home-hooter-surface__inner">
          <HomeBenefits />
          <HomeTrustBanner />
          <HomePromoCarousel />
          <HomeFeaturedCars />
          <HomeHowItWorks />
          <HomeExplore />
          <HomeSellBand />
          <FAQ />
          <CustomerReviews />
          <HomeVisitCta />
        </div>
      </div>
    </div>
  );
}