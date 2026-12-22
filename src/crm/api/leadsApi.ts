import { API_BASE_URL } from './config';
import { apiFetch } from './client';
import { loadAuthToken } from '../storage/authToken';
import type {
  FollowUp,
  FollowUpStatus,
  FollowUpType,
  Lead,
  LeadActivity,
  LeadPriority,
  LeadSource,
  LeadStatus,
  LostReason,
} from '../types/crm.types';

export interface ApiLeadRecord {
  id: string;
  leadNumber: string;
  customerName: string;
  mobile: string;
  alternateContact?: string;
  whatsapp?: string;
  email?: string;
  city?: string;
  source: LeadSource;
  preferredCar?: string;
  budget?: number;
  budgetMin?: number;
  budgetMax?: number;
  preferredYear?: string;
  fuelType?: string;
  transmission?: string;
  purchaseTimeline?: string;
  priority: LeadPriority;
  assignedStaffId: string | null;
  status: LeadStatus;
  lostReason?: LostReason;
  lostNotes?: string;
  onHoldReason?: string;
  remarks?: string;
  interestedVehicleId?: string | null;
  bookingId?: string | null;
  createdById: string;
  lastContactAt?: string;
  nextFollowUpAt?: string;
  createdAt: string;
  updatedAt: string;
  followUps?: ApiFollowUpRecord[];
  activities?: ApiActivityRecord[];
}

export interface ApiFollowUpRecord {
  id: string;
  scheduledAt: string;
  type: FollowUpType;
  assignedStaffId: string;
  notes?: string;
  status: FollowUpStatus;
  outcome?: string;
  createdById?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiActivityRecord {
  id: string;
  actorId: string;
  type: LeadActivity['type'];
  title: string;
  detail?: string;
  meta?: Record<string, string>;
  createdAt: string;
}

export function mapApiLeadToCrmLead(api: ApiLeadRecord): Lead {
  return {
    id: api.id,
    leadNumber: api.leadNumber,
    customerName: api.customerName,
    mobile: api.mobile,
    alternateContact: api.alternateContact,
    whatsapp: api.whatsapp,
    email: api.email,
    city: api.city,
    source: api.source,
    preferredCar: api.preferredCar,
    budget: api.budget,
    budgetMin: api.budgetMin,
    budgetMax: api.budgetMax,
    preferredYear: api.preferredYear,
    fuelType: api.fuelType as Lead['fuelType'],
    transmission: api.transmission as Lead['transmission'],
    purchaseTimeline: api.purchaseTimeline as Lead['purchaseTimeline'],
    priority: api.priority,
    assignedStaffId: api.assignedStaffId,
    status: api.status,
    lostReason: api.lostReason,
    lostNotes: api.lostNotes,
    onHoldReason: api.onHoldReason,
    remarks: api.remarks,
    interestedVehicleId: api.interestedVehicleId ?? undefined,
    bookingId: api.bookingId ?? undefined,
    createdById: api.createdById,
    createdAt: api.createdAt,
    updatedAt: api.updatedAt,
    lastContactAt: api.lastContactAt,
    nextFollowUpAt: api.nextFollowUpAt,
  };
}

export function mapApiFollowUp(leadId: string, fu: ApiFollowUpRecord): FollowUp {
  return {
    id: fu.id,
    leadId,
    scheduledAt: fu.scheduledAt,
    type: fu.type,
    assignedStaffId: fu.assignedStaffId,
    notes: fu.notes,
    status: fu.status,
    outcome: fu.outcome,
    createdById: fu.createdById,
    createdAt: fu.createdAt,
    updatedAt: fu.updatedAt,
  };
}

export function mapApiActivity(leadId: string, act: ApiActivityRecord): LeadActivity {
  return {
    id: act.id,
    leadId,
    actorId: act.actorId,
    type: act.type,
    title: act.title,
    detail: act.detail,
    meta: act.meta,
    createdAt: act.createdAt,
  };
}

export function flattenLeadsSidecars(leads: ApiLeadRecord[]): {
  followUps: FollowUp[];
  activities: LeadActivity[];
} {
  const followUps: FollowUp[] = [];
  const activities: LeadActivity[] = [];
  for (const lead of leads) {
    if (lead.followUps) {
      for (const fu of lead.followUps) {
        followUps.push(mapApiFollowUp(lead.id, fu));
      }
    }
    if (lead.activities) {
      for (const act of lead.activities) {
        activities.push(mapApiActivity(lead.id, act));
      }
    }
  }
  return { followUps, activities };
}

export type LeadsListQuery = Record<string, string | number | undefined>;

function toQueryString(query: LeadsListQuery): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === '') continue;
    params.set(key, String(value));
  }
  const s = params.toString();
  return s ? `?${s}` : '';
}

export async function fetchLeads(query: LeadsListQuery = {}) {
  return apiFetch<{
    ok: true;
    leads: ApiLeadRecord[];
    pagination: { page: number; limit: number; total: number; pages: number };
  }>(`/api/leads${toQueryString({ limit: 100, ...query })}`);
}

export async function fetchLead(id: string, include = 'followUps,activities') {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>(
    `/api/leads/${id}?include=${encodeURIComponent(include)}`,
  );
}

export async function createApiLead(body: Partial<Lead> & { customerName: string; mobile: string; source: LeadSource }) {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>('/api/leads', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function patchApiLead(id: string, body: Partial<Lead> & { onHoldReason?: string }) {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>(`/api/leads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export async function patchApiLeadStage(id: string, status: LeadStatus) {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>(`/api/leads/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteApiLead(id: string) {
  return apiFetch<{ ok: true; message: string }>(`/api/leads/${id}`, { method: 'DELETE' });
}

export async function bulkAssignApiLeads(leadIds: string[], assignedStaffId: string | null) {
  return apiFetch<{ ok: true; message: string; count: number }>('/api/leads/bulk-assign', {
    method: 'POST',
    body: JSON.stringify({ leadIds, assignedStaffId }),
  });
}

export async function bulkDeleteApiLeads(leadIds: string[]) {
  return apiFetch<{ ok: true; deleted: number }>('/api/leads/bulk', {
    method: 'DELETE',
    body: JSON.stringify({ leadIds }),
  });
}

export async function logApiContact(
  leadId: string,
  body: {
    contactType: FollowUpType;
    clientResponse: string;
    outcome?: 'schedule' | 'purchased' | 'do_not_call';
    newStatus?: LeadStatus;
    nextFollowUpAt?: string;
    nextFollowUpType?: FollowUpType;
    assignStaffId?: string | null;
    priority?: LeadPriority;
    budget?: number;
    lostReason?: LostReason;
    completeScheduledFollowUpId?: string;
  },
) {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>(`/api/leads/${leadId}/contact-log`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function scheduleApiFollowUp(
  leadId: string,
  body: {
    scheduledAt: string;
    type: FollowUpType;
    assignedStaffId: string;
    notes?: string;
  },
) {
  return apiFetch<{ ok: true; lead: ApiLeadRecord }>(`/api/leads/${leadId}/follow-ups`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function importLeadsCsvFile(file: File) {
  const token = loadAuthToken();
  const form = new FormData();
  form.append('file', file);
  const response = await fetch(`${API_BASE_URL}/api/leads/import`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    imported?: number;
    errors?: { row: number; message: string }[];
  };
  if (!response.ok) {
    throw new Error(data.message ?? `Import failed (${response.status})`);
  }
  return data as {
    ok: true;
    imported: number;
    skipped: number;
    errors: { row: number; message: string }[];
  };
}

export async function downloadLeadsExport(query: LeadsListQuery = {}) {
  const token = loadAuthToken();
  const qs = toQueryString(query);
  const response = await fetch(`${API_BASE_URL}/api/leads/export${qs}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => ({}))) as { message?: string };
    throw new Error(data.message ?? `Export failed (${response.status})`);
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `unity-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function leadDisplayId(lead: Lead & { leadNumber?: string }): string {
  return (lead as Lead & { leadNumber?: string }).leadNumber ?? lead.id;
}