import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  CrmTable,
  crmTableActionsClass,
} from '../common/components/CrmTable';
import { ApiError } from '../api/client';
import {
  createRole,
  deleteRole,
  fetchRoles,
  updateRole,
  type ApiRole,
} from '../api/rolesApi';
import { RolePermissionsEditor } from '../components/roles/RolePermissionsEditor';

const emptyForm = {
  name: '',
  permissions: new Set<string>(),
};

export function RolesPage() {
  const [roles, setRoles] = useState<ApiRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadRoles = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchRoles();
      setRoles(res.roles);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Failed to load roles.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRoles();
  }, [loadRoles]);

  function resetForm() {
    setForm({ name: '', permissions: new Set() });
    setEditingId(null);
    setError('');
  }

  function closeForm() {
    resetForm();
    setFormOpen(false);
  }

  function openCreate() {
    resetForm();
    setFormOpen(true);
    setMessage('');
  }

  function openEdit(role: ApiRole) {
    setEditingId(role.id);
    setForm({
      name: role.name,
      permissions: new Set(role.permissions),
    });
    setFormOpen(true);
    setError('');
    setMessage('');
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const name = form.name.trim().toLowerCase();
    if (!name) {
      setError('Role name is required.');
      return;
    }
    const permissions = [...form.permissions];
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await updateRole(editingId, { name, permissions });
        setMessage(`Updated role “${name}”.`);
      } else {
        await createRole({ name, permissions });
        setMessage(`Created role “${name}”.`);
      }
      closeForm();
      await loadRoles();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not save role.');
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(role: ApiRole) {
    const ok = window.confirm(`Delete role “${role.name}”? This cannot be undone.`);
    if (!ok) return;
    setError('');
    try {
      await deleteRole(role.id);
      if (editingId === role.id) closeForm();
      setMessage(`Deleted role “${role.name}”.`);
      await loadRoles();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not delete role.');
    }
  }

  return (
    <>
      <header className="crm-topbar">
        <div>
          <h1 className="crm-page-title">Roles & permissions</h1>
          <p className="crm-page-sub">
            Define what each role can do — assign roles when creating users
          </p>
        </div>
        <div className="crm-actions">
          {formOpen ? (
            <button type="button" className="crm-btn crm-btn-secondary" onClick={closeForm}>
              <X size={16} aria-hidden />
              Close form
            </button>
          ) : (
            <button type="button" className="crm-btn crm-btn-primary" onClick={openCreate}>
              <Plus size={16} aria-hidden />
              Create role
            </button>
          )}
        </div>
      </header>

      {message ? <div className="crm-alert crm-alert-success">{message}</div> : null}
      {error ? <div className="crm-alert crm-alert-error">{error}</div> : null}

      {formOpen ? (
        <section className="crm-panel crm-user-form-panel">
          <h2 className="crm-panel-title">{editingId ? 'Edit role' : 'Create role'}</h2>
          <form className="crm-form" onSubmit={onSubmit}>
            <div className="crm-field" style={{ maxWidth: '28rem' }}>
              <label htmlFor="role-name">Role name *</label>
              <input
                id="role-name"
                required
                placeholder="e.g. manager"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={saving}
              />
              <p className="crm-field-hint">
                Names like <strong>admin</strong>, <strong>manager</strong>, or{' '}
                <strong>salesperson</strong> map to system access levels.
              </p>
            </div>
            <h3 className="crm-panel-subtitle">Modules</h3>
            <RolePermissionsEditor
              value={form.permissions}
              onChange={(permissions) => setForm({ ...form, permissions })}
              disabled={saving}
            />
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
        <p className="crm-page-sub">Loading roles…</p>
      ) : (
        <CrmTable stickyHeader>
          <thead>
            <tr>
              <th>Name</th>
              <th>Permissions</th>
              <th>Updated</th>
              <th className={crmTableActionsClass}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.length === 0 ? (
              <tr>
                <td colSpan={4} className="crm-empty">
                  No roles yet. Create one to assign to users.
                </td>
              </tr>
            ) : (
              roles.map((role) => (
                <tr key={role.id}>
                  <td>
                    <strong>{role.name}</strong>
                  </td>
                  <td>{role.permissions.length} module(s)</td>
                  <td>{new Date(role.updatedAt).toLocaleDateString('en-IN')}</td>
                  <td className={crmTableActionsClass}>
                    <div className="crm-table-icon-actions">
                      <button
                        type="button"
                        className="crm-table-icon-btn"
                        title="Edit role"
                        aria-label={`Edit ${role.name}`}
                        onClick={() => openEdit(role)}
                      >
                        <Pencil size={15} aria-hidden />
                      </button>
                      <button
                        type="button"
                        className="crm-table-icon-btn crm-table-icon-btn--danger"
                        title="Delete role"
                        aria-label={`Delete ${role.name}`}
                        onClick={() => onDelete(role)}
                      >
                        <Trash2 size={15} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </CrmTable>
      )}
    </>
  );
}