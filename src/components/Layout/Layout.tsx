import { useCallback, useEffect, useState } from 'react';
import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { RouteSeo } from '../seo/RouteSeo';
import { PageFallback } from './PageFallback';
import { SellCarProvider } from '../../context/SellCarContext';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import { SellCarModal } from '../SellCarModal/SellCarModal';
import { WhatsAppButton } from '../WhatsAppButton/WhatsAppButton';
import styles from './Layout.module.css';

export function Layout() {
  const { pathname } = useLocation();
  const [sellOpen, setSellOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const openSellModal = useCallback(() => setSellOpen(true), []);
  const closeSellModal = useCallback(() => setSellOpen(false), []);

  return (
    <SellCarProvider openSellModal={openSellModal}>
      <div className={styles.shell}>
        <RouteSeo />
        <Header />
        <main className={styles.main}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
        {sellOpen ? <SellCarModal onClose={closeSellModal} /> : null}
      </div>
    </SellCarProvider>
  );
}
