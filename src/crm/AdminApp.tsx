import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CrmProvider } from './context/CrmContext';
import { LoginPage } from './pages/LoginPage';
import styles from './AdminApp.module.css';

const AdminAuthenticatedRoutes = lazy(() =>
  import('./AdminAuthenticatedRoutes').then((m) => ({
    default: m.AdminAuthenticatedRoutes,
  })),
);

function AdminAuthFallback() {
  return (
    <div className={`crm-root ${styles.authFallback}`} aria-busy="true">
      <p className={styles.authFallbackText}>Loading workspace…</p>
    </div>
  );
}

export function AdminApp() {
  return (
    <CrmProvider>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route
          path="*"
          element={
            <Suspense fallback={<AdminAuthFallback />}>
              <AdminAuthenticatedRoutes />
            </Suspense>
          }
        />
      </Routes>
    </CrmProvider>
  );
}