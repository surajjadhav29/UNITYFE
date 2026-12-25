/**
 * CRM modules — one permission entry = full access to that module.
 * Keys must match UNITYBE `src/constants/modules.js`.
 */
export interface CrmModuleDef {
  key: string;
  label: string;
}

export const CRM_MODULES: CrmModuleDef[] = [
  { key: 'leads', label: 'Leads' },
  { key: 'follow_ups', label: 'Follow-ups' },
  { key: 'appointments', label: 'Appointments' },
  { key: 'stock_vehicle', label: 'Stock Vehicle' },
  { key: 'book_vehicle', label: 'Book Vehicle' },
  { key: 'reports', label: 'Reports' },
  { key: 'analysis', label: 'Analysis' },
  { key: 'users', label: 'Users' },
  { key: 'team', label: 'Team' },
  { key: 'contact_us', label: 'Contact Us' },
];

export const ALL_MODULE_KEYS = CRM_MODULES.map((m) => m.key);