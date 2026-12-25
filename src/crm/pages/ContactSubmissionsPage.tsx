import { useCallback, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useCrm } from '../context/CrmContext';
import { canViewContactSubmissions } from '../utils/permissions';
import { ApiError } from '../api/client';
import {
  fetchContactSubmissions,
  type ContactSubmissionRecord,
} from '../api/contactSubmissionsApi';

function formatWhen(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export function ContactSubmissionsPage() {
  const { currentUser } = useCrm();
  const [rows, setRows] = useState<ContactSubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchContactSubmissions({ limit: 200 });
      setRows(res.submissions ?? []);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Failed to load submissions.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!currentUser) return null;
  if (!canViewContactSubmissions(currentUser)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <>
      <header className="crm-topbar">
        <div>
          <h1 className="crm-page-title">Contact Us</h1>
          <p className="crm-page-sub">Messages submitted from the public website contact form</p>
        </div>
      </header>

      {error ? <div className="crm-alert crm-alert-error">{error}</div> : null}

      <div className="crm-panel overflow-x-auto">
        {loading ? (
          <p className="p-4 text-sm text-crm-muted">Loading…</p>
        ) : rows.length === 0 ? (
          <p className="crm-empty p-6">No contact submissions yet.</p>
        ) : (
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-crm-border bg-slate-50 text-xs font-semibold uppercase tracking-wide text-crm-muted">
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="min-w-[220px] px-4 py-3">Message</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-crm-border align-top hover:bg-slate-50/80">
                  <td className="whitespace-nowrap px-4 py-3 text-crm-muted">
                    {formatWhen(row.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-medium text-crm-text">{row.name}</td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${row.email}`} className="text-crm-primary hover:underline">
                      {row.email}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-crm-text">
                    {row.phone ? (
                      <a href={`tel:${row.phone}`} className="hover:underline">
                        {row.phone}
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-4 py-3 text-crm-text whitespace-pre-wrap">{row.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}