import { lazy, Suspense } from 'react';
import { HeroBanner } from '../components/HeroBanner/HeroBanner';
import { HomeBenefits } from '../components/home/HomeBenefits';
import { HomeTrustBanner } from '../components/home/HomeTrustBanner';
import { HomePromoCarousel } from '../components/home/HomePromoCarousel';
import { HomeExplore } from '../components/home/HomeExplore';
import { HomeFeaturedCars } from '../components/home/HomeFeaturedCars';
import { HomeHowItWorks } from '../components/home/HomeHowItWorks';
import { HomeSellBand } from '../components/home/HomeSellBand';
import { HomeHooterBackdrop } from '../components/home/HomeHooterBackdrop';
import '../styles/home-sections.css';
import '../styles/home-hooter-backdrop.css';
import styles from './HomePage.module.css';

const CustomerReviews = lazy(() =>
  import('../components/CustomerReviews/CustomerReviews').then((m) => ({
    default: m.CustomerReviews,
  })),
);
const FAQ = lazy(() =>
  import('../components/FAQ/FAQ').then((m) => ({
    default: m.FAQ,
  })),
);
const HomeVisitCta = lazy(() =>
  import('../components/home/HomeVisitCta').then((m) => ({
    default: m.HomeVisitCta,
  })),
);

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
          <Suspense fallback={null}>
            <FAQ />
            <CustomerReviews />
            <HomeVisitCta />
          </Suspense>
        </div>
      </div>
    </div>
  );
}