import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useCrm } from '../context/CrmContext';
import '../styles/crm.css';
import '../styles/crm-polish.css';

export function LoginPage() {
  const { login, currentUser, authReady, resetData } = useCrm();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin/dashboard';

  const [email, setEmail] = useState('admin@unityauto.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!authReady) {
    return (
      <div className="crm-root crm-login-shell">
        <p className="crm-login-sub">Loading…</p>
      </div>
    );
  }

  if (currentUser) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email, password);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      navigate(from, { replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  function loadShowcaseData() {
    resetData();
    setError('');
    setEmail('admin@unityauto.com');
    setPassword('');
  }

  return (
    <div className="crm-root crm-login-shell">
      <div className="crm-login-card">
        <div className="crm-login-brand">DriveNext CRM</div>
        <p className="crm-login-sub">Sign in to manage leads, follow-ups, and stock.</p>
        {error ? <div className="crm-alert crm-alert-error">{error}</div> : null}
        <form className="crm-form" onSubmit={onSubmit}>
          <div className="crm-field">
            <label htmlFor="crm-email">Email</label>
            <input
              id="crm-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
          </div>
          <div className="crm-field">
            <label htmlFor="crm-password">Password</label>
            <input
              id="crm-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
          </div>
          <button
            type="submit"
            className="crm-btn crm-btn-primary"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <button
          type="button"
          className="crm-btn crm-btn-secondary"
          style={{ width: '100%', marginTop: '0.75rem' }}
          onClick={loadShowcaseData}
          disabled={submitting}
        >
          Load showcase dashboard data
        </button>
        <p className="crm-login-sub" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
          API admin: <strong>admin@unityauto.com</strong> (password set in UNITYBE seed)
        </p>
        <p style={{ marginTop: '0.75rem', fontSize: '0.88rem' }}>
          <Link to="/" className="crm-link">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}