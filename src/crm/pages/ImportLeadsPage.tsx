import { useState, type ChangeEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { CrmTable } from '../common/components/CrmTable';
import { useCrm } from '../context/CrmContext';
import { canImportLeads } from '../utils/permissions';
import { importLeadsCsvFile } from '../api/leadsApi';
import type { LeadSource } from '../types/crm.types';
import { LEAD_SOURCES } from '../constants';

type PreviewRow = {
  customerName: string;
  mobile: string;
  source: LeadSource;
  city?: string;
  budget?: number;
  preferredCar?: string;
};

function parseCsv(text: string): PreviewRow[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/"/g, ''));
  const idx = (names: string[]) => headers.findIndex((h) => names.some((n) => h.includes(n)));

  const nameI = idx(['name', 'customer']);
  const mobileI = idx(['mobile', 'phone']);
  const sourceI = idx(['source']);
  const cityI = idx(['city', 'location']);
  const budgetI = idx(['budget']);
  const carI = idx(['car', 'model', 'preferred']);

  if (nameI < 0 || mobileI < 0) return [];

  const rows: PreviewRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols =
      lines[i].match(/("([^"]|"")*"|[^,]*)/g)?.map((c) =>
        c.replace(/^"|"$/g, '').replace(/""/g, '"').trim(),
      ) ?? [];
    const customerName = cols[nameI]?.trim();
    const mobile = cols[mobileI]?.replace(/\D/g, '').slice(-10);
    if (!customerName || mobile.length !== 10) continue;
    let source = (cols[sourceI]?.trim() || 'Other') as LeadSource;
    if (!LEAD_SOURCES.includes(source)) source = 'Other';
    const budgetRaw = cols[budgetI]?.replace(/\D/g, '');
    rows.push({
      customerName,
      mobile,
      source,
      city: cols[cityI]?.trim(),
      budget: budgetRaw ? Number(budgetRaw) : undefined,
      preferredCar: cols[carI]?.trim(),
    });
  }
  return rows;
}

export function ImportLeadsPage() {
  const { currentUser, refreshLeads } = useCrm();
  const [preview, setPreview] = useState<PreviewRow[]>([]);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);
  const [rowErrors, setRowErrors] = useState<{ row: number; message: string }[]>([]);

  if (!currentUser) return null;
  if (!canImportLeads(currentUser)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    setError('');
    setMessage('');
    setRowErrors([]);
    const file = e.target.files?.[0];
    if (!file) return;
    setImportFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsv(String(reader.result ?? ''));
      if (rows.length === 0) {
        setError(
          'Could not read CSV. Need columns: customer name, mobile (optional: source, city, budget).',
        );
        setPreview([]);
        return;
      }
      setPreview(rows);
    };
    reader.readAsText(file);
  }

  async function importAll() {
    if (!importFile) return;
    setImporting(true);
    setError('');
    setMessage('');
    try {
      const result = await importLeadsCsvFile(importFile);
      await refreshLeads();
      setRowErrors(result.errors ?? []);
      setMessage(`${result.imported} leads imported as New.`);
      if (result.errors?.length) {
        setError(`${result.errors.length} row(s) had errors (see list below).`);
      }
      setPreview([]);
      setImportFile(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Import failed.');
    } finally {
      setImporting(false);
    }
  }

  return (
    <>
      <header className="crm-topbar">
        <div>
          <h1 className="crm-page-title">Import leads</h1>
          <p className="crm-page-sub">
            Upload CSV — rows are saved to the <strong>UNITYBE</strong> API as <strong>New</strong>
          </p>
        </div>
      </header>

      <section className="crm-panel crm-import-panel">
        <label className="crm-import-drop">
          <Upload size={28} aria-hidden />
          <span>Choose .csv file (export from Excel as CSV)</span>
          <input type="file" accept=".csv,text/csv" onChange={onFile} hidden />
        </label>
        <p className="crm-import-hint">
          Example header: <code>customerName,mobile,source,city,budget,preferredCar</code>
        </p>
      </section>

      {error ? <div className="crm-alert crm-alert-error">{error}</div> : null}
      {message ? <div className="crm-alert crm-alert-success">{message}</div> : null}

      {rowErrors.length > 0 ? (
        <ul className="crm-alert crm-alert-warning">
          {rowErrors.slice(0, 20).map((err, i) => (
            <li key={i}>
              Row {err.row}: {err.message}
            </li>
          ))}
        </ul>
      ) : null}

      {preview.length > 0 ? (
        <>
          <div className="crm-actions" style={{ marginBottom: '1rem' }}>
            <button
              type="button"
              className="crm-btn crm-btn-primary"
              disabled={importing || !importFile}
              onClick={() => void importAll()}
            >
              Import {preview.length} leads
            </button>
            <Link to="/admin/leads?status=New" className="crm-btn crm-btn-secondary">
              View new leads
            </Link>
          </div>
          <CrmTable stickyHeader>
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Source</th>
                <th>City</th>
                <th>Budget</th>
              </tr>
            </thead>
            <tbody>
              {preview.slice(0, 50).map((r, i) => (
                <tr key={i}>
                  <td>{r.customerName}</td>
                  <td>{r.mobile}</td>
                  <td>{r.source}</td>
                  <td>{r.city ?? '—'}</td>
                  <td>{r.budget ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </CrmTable>
        </>
      ) : null}
    </>
  );
}