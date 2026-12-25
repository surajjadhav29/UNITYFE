import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './layout/AdminLayout';
import { RequireAdmin, RequireAuth, RequireReports } from './components/RequireAuth';
import { DashboardPage } from './pages/DashboardPage';
import { LeadsPage } from './pages/LeadsPage';
import { LeadDetailPage } from './pages/LeadDetailPage';
import { LeadFormPage } from './pages/LeadFormPage';
import { VehiclesPage } from './pages/VehiclesPage';
import { VehicleFormPage } from './pages/VehicleFormPage';
import { UsersPage } from './pages/UsersPage';
import { RolesPage } from './pages/RolesPage';
import { LogsPage } from './pages/LogsPage';
import { ReportsPage } from './pages/ReportsPage';
import { FollowUpsPage } from './pages/FollowUpsPage';
import { ImportLeadsPage } from './pages/ImportLeadsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { BookingsPage } from './pages/BookingsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ContactSubmissionsPage } from './pages/ContactSubmissionsPage';

/** Loaded only after login — keeps the public login route fast. */
export function AdminAuthenticatedRoutes() {
  return (
    <Routes>
      <Route
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="leads" element={<LeadsPage />} />
        <Route path="leads/import" element={<ImportLeadsPage />} />
        <Route path="leads/new" element={<LeadFormPage />} />
        <Route path="leads/:id" element={<LeadDetailPage />} />
        <Route path="leads/:id/edit" element={<LeadFormPage />} />
        <Route path="follow-ups" element={<FollowUpsPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="vehicles" element={<VehiclesPage />} />
        <Route path="vehicles/new" element={<VehicleFormPage />} />
        <Route path="vehicles/:id/edit" element={<VehicleFormPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="contact-us" element={<ContactSubmissionsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route
          path="reports"
          element={
            <RequireReports>
              <ReportsPage />
            </RequireReports>
          }
        />
        <Route
          path="users"
          element={
            <RequireAdmin>
              <UsersPage />
            </RequireAdmin>
          }
        />
        <Route
          path="roles"
          element={
            <RequireAdmin>
              <RolesPage />
            </RequireAdmin>
          }
        />
        <Route
          path="logs"
          element={
            <RequireAdmin>
              <LogsPage />
            </RequireAdmin>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
}