import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../api/client';
import {
  bulkAssignApiLeads,
  bulkDeleteApiLeads,
  createApiLead,
  fetchLead,
  fetchLeads,
  flattenLeadsSidecars,
  logApiContact,
  mapApiLeadToCrmLead,
  patchApiLead,
  patchApiLeadStage,
  scheduleApiFollowUp,
} from '../api/leadsApi';
import { fetchUsers, mapApiUserRecordToCrmUser } from '../api/usersApi';
import type {
  CrmUser,
  FollowUp,
  FollowUpType,
  Lead,
  LeadActivity,
  LeadSource,
  LeadStatus,
} from '../types/crm.types';

type LeadInput = Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'createdById'> & { id?: string };

export interface LogContactInput {
  leadId: string;
  contactType: FollowUpType;
  clientResponse: string;
  newStatus?: LeadStatus;
  assignStaffId?: string | null;
  nextFollowUpAt?: string;
  nextFollowUpType?: FollowUpType;
  completeScheduledFollowUpId?: string;
  priority?: Lead['priority'];
  budget?: number;
  lostReason?: Lead['lostReason'];
  stopFollowUps?: boolean;
  markContacted?: boolean;
}

function upsertLead(list: Lead[], lead: Lead): Lead[] {
  const idx = list.findIndex((l) => l.id === lead.id);
  if (idx >= 0) {
    const next = [...list];
    next[idx] = lead;
    return next;
  }
  return [lead, ...list];
}

function replaceSidecars(
  leadId: string,
  apiLead: import('../api/leadsApi').ApiLeadRecord,
  setFollowUps: React.Dispatch<React.SetStateAction<FollowUp[]>>,
  setActivities: React.Dispatch<React.SetStateAction<LeadActivity[]>>,
) {
  const { followUps, activities } = flattenLeadsSidecars([apiLead]);
  setFollowUps((prev) => [...prev.filter((f) => f.leadId !== leadId), ...followUps]);
  setActivities((prev) => [...prev.filter((a) => a.leadId !== leadId), ...activities]);
}

export function useApiLeadsState(apiUser: CrmUser | null) {
  const [apiLeads, setApiLeads] = useState<Lead[]>([]);
  const [apiFollowUps, setApiFollowUps] = useState<FollowUp[]>([]);
  const [apiActivities, setApiActivities] = useState<LeadActivity[]>([]);
  const [teamUsers, setTeamUsers] = useState<CrmUser[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);

  const enabled = Boolean(apiUser);

  const refreshLeads = useCallback(async () => {
    if (!enabled) return;
    setLeadsLoading(true);
    try {
      const res = await fetchLeads({ limit: 200 });
      setApiLeads(res.leads.map(mapApiLeadToCrmLead));
    } catch {
      /* keep prior */
    } finally {
      setLeadsLoading(false);
    }
  }, [enabled]);

  const hydrateLead = useCallback(async (id: string) => {
    const res = await fetchLead(id);
    const lead = mapApiLeadToCrmLead(res.lead);
    setApiLeads((prev) => upsertLead(prev, lead));
    replaceSidecars(id, res.lead, setApiFollowUps, setApiActivities);
    return lead;
  }, []);

  const loadTeamUsers = useCallback(async () => {
    if (!enabled) return;
    try {
      const res = await fetchUsers();
      setTeamUsers(res.users.map(mapApiUserRecordToCrmUser));
    } catch {
      /* ignore */
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      setApiLeads([]);
      setApiFollowUps([]);
      setApiActivities([]);
      return;
    }
    void refreshLeads();
    void loadTeamUsers();
  }, [enabled, refreshLeads, loadTeamUsers]);

  const createLead = useCallback(
    async (input: LeadInput): Promise<Lead | { error: string }> => {
      try {
        const res = await createApiLead({
          customerName: input.customerName,
          mobile: input.mobile,
          source: input.source as LeadSource,
          alternateContact: input.alternateContact,
          whatsapp: input.whatsapp,
          email: input.email,
          city: input.city,
          preferredCar: input.preferredCar,
          budget: input.budget,
          preferredYear: input.preferredYear,
          fuelType: input.fuelType,
          transmission: input.transmission,
          purchaseTimeline: input.purchaseTimeline,
          priority: input.priority,
          assignedStaffId: input.assignedStaffId,
          status: input.status,
          lostReason: input.lostReason,
          lostNotes: input.lostNotes,
          remarks: input.remarks,
          interestedVehicleId: input.interestedVehicleId,
        });
        const lead = mapApiLeadToCrmLead(res.lead);
        setApiLeads((prev) => upsertLead(prev, lead));
        return lead;
      } catch (e) {
        return { error: e instanceof ApiError ? e.message : 'Failed to create lead.' };
      }
    },
    [],
  );

  const updateLead = useCallback(
    async (id: string, patch: Partial<LeadInput>): Promise<Lead | { error: string }> => {
      try {
        const body: Record<string, unknown> = { ...patch };
        if (patch.status && !patch.lostReason && !patch.onHoldReason && Object.keys(patch).length <= 2) {
          const res = await patchApiLeadStage(id, patch.status);
          const lead = mapApiLeadToCrmLead(res.lead);
          setApiLeads((prev) => upsertLead(prev, lead));
          return lead;
        }
        const res = await patchApiLead(id, body as Partial<Lead>);
        const lead = mapApiLeadToCrmLead(res.lead);
        setApiLeads((prev) => upsertLead(prev, lead));
        return lead;
      } catch (e) {
        return { error: e instanceof ApiError ? e.message : 'Failed to update lead.' };
      }
    },
    [],
  );

  const deleteLeads = useCallback(async (leadIds: string[]) => {
    try {
      await bulkDeleteApiLeads(leadIds);
      setApiLeads((prev) => prev.filter((l) => !leadIds.includes(l.id)));
      setApiFollowUps((prev) => prev.filter((f) => !leadIds.includes(f.leadId)));
      setApiActivities((prev) => prev.filter((a) => !leadIds.includes(a.leadId)));
      return { ok: true as const };
    } catch (e) {
      return {
        ok: false as const,
        error: e instanceof ApiError ? e.message : 'Failed to delete leads.',
      };
    }
  }, []);

  const bulkAssignLeads = useCallback(async (leadIds: string[], staffId: string | null) => {
    try {
      await bulkAssignApiLeads(leadIds, staffId);
      await refreshLeads();
      return { ok: true as const };
    } catch (e) {
      return {
        ok: false as const,
        error: e instanceof ApiError ? e.message : 'Bulk assign failed.',
      };
    }
  }, [refreshLeads]);

  const logContact = useCallback(
    async (input: LogContactInput) => {
      let outcome: 'schedule' | 'purchased' | 'do_not_call' | undefined;
      if (input.stopFollowUps && input.newStatus === 'Won') outcome = 'purchased';
      else if (input.stopFollowUps) outcome = 'do_not_call';
      else outcome = 'schedule';

      try {
        const res = await logApiContact(input.leadId, {
          contactType: input.contactType,
          clientResponse: input.clientResponse,
          outcome,
          newStatus: input.newStatus,
          nextFollowUpAt: input.nextFollowUpAt,
          nextFollowUpType: input.nextFollowUpType,
          assignStaffId: input.assignStaffId,
          priority: input.priority,
          budget: input.budget,
          lostReason: input.lostReason,
          completeScheduledFollowUpId: input.completeScheduledFollowUpId,
        });
        const lead = mapApiLeadToCrmLead(res.lead);
        setApiLeads((prev) => upsertLead(prev, lead));
        replaceSidecars(input.leadId, res.lead, setApiFollowUps, setApiActivities);
        return { ok: true as const };
      } catch (e) {
        return {
          ok: false as const,
          error: e instanceof ApiError ? e.message : 'Failed to log contact.',
        };
      }
    },
    [],
  );

  const scheduleFollowUp = useCallback(
    async (input: {
      leadId: string;
      scheduledAt: string;
      type: FollowUpType;
      assignedStaffId: string;
      notes?: string;
    }) => {
      try {
        const res = await scheduleApiFollowUp(input.leadId, input);
        const lead = mapApiLeadToCrmLead(res.lead);
        setApiLeads((prev) => upsertLead(prev, lead));
        replaceSidecars(input.leadId, res.lead, setApiFollowUps, setApiActivities);
      } catch {
        /* ignore */
      }
    },
    [],
  );

  const findDuplicateMobile = useCallback(
    (mobile: string, excludeLeadId?: string) => {
      const norm = mobile.replace(/\D/g, '').slice(-10);
      return apiLeads.find(
        (l) => l.id !== excludeLeadId && l.mobile.replace(/\D/g, '').slice(-10) === norm,
      );
    },
    [apiLeads],
  );

  return {
    enabled,
    apiLeads,
    apiFollowUps,
    apiActivities,
    teamUsers,
    leadsLoading,
    refreshLeads,
    hydrateLead,
    createLead,
    updateLead,
    deleteLeads,
    bulkAssignLeads,
    logContact,
    scheduleFollowUp,
    findDuplicateMobile,
  };
}