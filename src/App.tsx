import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { AdminEntryFallback } from './components/Layout/AdminEntryFallback';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const BuyPage = lazy(() => import('./pages/BuyPage').then((m) => ({ default: m.BuyPage })));
const SellPage = lazy(() => import('./pages/SellPage').then((m) => ({ default: m.SellPage })));
const BrowsePage = lazy(() =>
  import('./pages/BrowsePage').then((m) => ({ default: m.BrowsePage })),
);
const CarDetailsPage = lazy(() =>
  import('./pages/CarDetailsPage').then((m) => ({ default: m.CarDetailsPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const AdminApp = lazy(() => import('./crm/AdminApp').then((m) => ({ default: m.AdminApp })));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<AdminEntryFallback />}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="buy" element={<BuyPage />} />
          <Route path="sell" element={<SellPage />} />
          <Route path="cars" element={<BrowsePage />} />
          <Route path="cars/:id" element={<CarDetailsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}