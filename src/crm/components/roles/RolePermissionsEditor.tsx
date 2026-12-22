import { CRM_MODULES } from '../../constants/permissions';

interface RolePermissionsEditorProps {
  value: Set<string>;
  onChange: (next: Set<string>) => void;
  disabled?: boolean;
}

export function RolePermissionsEditor({
  value,
  onChange,
  disabled,
}: RolePermissionsEditorProps) {
  function toggle(key: string) {
    if (disabled) return;
    const next = new Set(value);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onChange(next);
  }

  function setAll(on: boolean) {
    if (disabled) return;
    onChange(new Set(on ? CRM_MODULES.map((m) => m.key) : []));
  }

  return (
    <div className="crm-permissions-grid">
      <div className="crm-permissions-toolbar">
        <button type="button" className="crm-link" onClick={() => setAll(true)} disabled={disabled}>
          Select all modules
        </button>
        <span className="crm-permissions-module-hint"> · </span>
        <button type="button" className="crm-link" onClick={() => setAll(false)} disabled={disabled}>
          Clear
        </button>
      </div>
      <ul className="crm-permissions-list crm-modules-list">
        {CRM_MODULES.map((mod) => (
          <li key={mod.key}>
            <label className="crm-checkbox-row">
              <input
                type="checkbox"
                checked={value.has(mod.key)}
                onChange={() => toggle(mod.key)}
                disabled={disabled}
              />
              <span>
                <strong>{mod.label}</strong>
                <span className="crm-perm-key"> {mod.key}</span>
              </span>
            </label>
            <p className="crm-field-hint">Full access within {mod.label}.</p>
          </li>
        ))}
      </ul>
    </div>
  );
}