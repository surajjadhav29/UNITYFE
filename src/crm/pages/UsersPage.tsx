import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  CrmTable,
  crmTableActionsClass,
} from '../common/components/CrmTable';
import { ApiError } from '../api/client';
import { fetchRoles, type ApiRole } from '../api/rolesApi';
import {
  createApiUser,
  deleteApiUser,
  fetchUsers,
  mapApiUserRecordToCrmUser,
  updateApiUser,
} from '../api/usersApi';
import { useCrm } from '../context/CrmContext';

type UserRow = ReturnType<typeof mapApiUserRecordToCrmUser>;

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  roleId: '',
  password: '',
  status: 'active' as UserRow['status'],
};

export function UsersPage() {
  const { state, currentUser } = useCrm();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [roles, setRoles] = useState<ApiRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [usersRes, rolesRes] = await Promise.all([fetchUsers(), fetchRoles()]);
      setUsers(usersRes.users.map(mapApiUserRecordToCrmUser));
      setRoles(rolesRes.roles);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Failed to load users or roles.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function resetForm() {
    setForm({ ...emptyForm, roleId: roles[0]?.id ?? '' });
    setEditingId(null);
    setError('');
  }

  function closeForm() {
    resetForm();
    setFormOpen(false);
  }

  function openCreate() {
    setForm({ ...emptyForm, roleId: roles[0]?.id ?? '' });
    setEditingId(null);
    setFormOpen(true);
    setMessage('');
    setError('');
  }

  function openEdit(user: UserRow) {
    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      roleId: user.roleId ?? roles[0]?.id ?? '',
      password: '',
      status: user.status,
    });
    setFormOpen(true);
    setError('');
    setMessage('');
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.roleId) {
      setError('Select a role from the list.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        const body: Parameters<typeof updateApiUser>[1] = {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          roleId: form.roleId,
          status: form.status,
        };
        if (form.password.trim()) body.password = form.password;
        const res = await updateApiUser(editingId, body);
        setMessage(`Updated ${res.user.name}.`);
      } else {
        if (!form.password.trim()) {
          setError('Password is required for new users.');
          setSaving(false);
          return;
        }
        const res = await createApiUser({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
          roleId: form.roleId,
          status: 'active',
        });
        setMessage(`Created ${res.user.name}.`);
      }
      closeForm();
      await loadData();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not save user.');
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(user: UserRow) {
    if (user.id === currentUser?.id) {
      setError('You cannot delete your own account.');
      return;
    }
    const ok = window.confirm(`Delete ${user.name}? This cannot be undone.`);
    if (!ok) return;
    setError('');
    try {
      await deleteApiUser(user.id);
      if (editingId === user.id) closeForm();
      setMessage(`Deleted ${user.name}.`);
      await loadData();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not delete user.');
    }
  }

  function roleDisplay(user: UserRow) {
    return user.assignedRoleName ?? user.role;
  }

  return (
    <>
      <header className="crm-topbar">
        <div>
          <h1 className="crm-page-title">Users</h1>
          <p className="crm-page-sub">Staff accounts and role assignment (admin)</p>
        </div>
        <div className="crm-actions">
          {formOpen ? (
            <button type="button" className="crm-btn crm-btn-secondary" onClick={closeForm}>
              <X size={16} aria-hidden />
              Close form
            </button>
          ) : (
            <button
              type="button"
              className="crm-btn crm-btn-primary"
              onClick={openCreate}
              disabled={roles.length === 0}
            >
              <Plus size={16} aria-hidden />
              Create user
            </button>
          )}
        </div>
      </header>

      {roles.length === 0 && !loading ? (
        <div className="crm-alert crm-alert-error">
          No roles in the system. Create roles first under{' '}
          <Link to="/admin/roles">Roles & permissions</Link>.
        </div>
      ) : null}

      {message ? <div className="crm-alert crm-alert-success">{message}</div> : null}
      {error ? <div className="crm-alert crm-alert-error">{error}</div> : null}

      {formOpen ? (
        <section className="crm-panel crm-user-form-panel">
          <h2 className="crm-panel-title">{editingId ? 'Edit user' : 'Create user'}</h2>
          <form className="crm-form" onSubmit={onSubmit}>
            <div className="crm-form-grid">
              <div className="crm-field">
                <label htmlFor="user-name">Name *</label>
                <input
                  id="user-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={saving}
                />
              </div>
              <div className="crm-field">
                <label htmlFor="user-email">Email *</label>
                <input
                  id="user-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={saving}
                />
              </div>
              <div className="crm-field">
                <label htmlFor="user-phone">Phone</label>
                <input
                  id="user-phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  disabled={saving}
                />
              </div>
              <div className="crm-field">
                <label htmlFor="user-role">Role *</label>
                <select
                  id="user-role"
                  required
                  value={form.roleId}
                  onChange={(e) => setForm({ ...form, roleId: e.target.value })}
                  disabled={saving}
                >
                  <option value="">Select role…</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.permissions.length} modules)
                    </option>
                  ))}
                </select>
              </div>
              <div className="crm-field">
                <label htmlFor="user-password">
                  Password {editingId ? '(leave blank to keep)' : '*'}
                </label>
                <input
                  id="user-password"
                  type="password"
                  required={!editingId}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  disabled={saving}
                />
              </div>
              {editingId ? (
                <div className="crm-field">
                  <label htmlFor="user-status">Status</label>
                  <select
                    id="user-status"
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as UserRow['status'],
                      })
                    }
                    disabled={saving}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              ) : null}
            </div>
            <div className="crm-user-form-actions">
              <button
                type="submit"
                className="crm-btn crm-btn-primary crm-btn-sm"
                disabled={saving}
              >
                {saving ? 'Saving…' : editingId ? 'Update' : 'Save'}
              </button>
              <button
                type="button"
                className="crm-btn crm-btn-secondary crm-btn-sm"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {loading ? (
        <p className="crm-page-sub">Loading users…</p>
      ) : (
        <CrmTable stickyHeader>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Leads owned</th>
              <th className={crmTableActionsClass}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const owned = state.leads.filter((l) => l.assignedStaffId === u.id).length;
              return (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{roleDisplay(u)}</td>
                  <td>{u.status}</td>
                  <td>{owned}</td>
                  <td className={crmTableActionsClass}>
                    <div className="crm-table-icon-actions">
                      <button
                        type="button"
                        className="crm-table-icon-btn"
                        title="Edit user"
                        aria-label={`Edit ${u.name}`}
                        onClick={() => openEdit(u)}
                      >
                        <Pencil size={15} aria-hidden />
                      </button>
                      <button
                        type="button"
                        className="crm-table-icon-btn crm-table-icon-btn--danger"
                        title="Delete user"
                        aria-label={`Delete ${u.name}`}
                        onClick={() => onDelete(u)}
                        disabled={u.id === currentUser?.id}
                      >
                        <Trash2 size={15} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </CrmTable>
      )}
    </>
  );
}