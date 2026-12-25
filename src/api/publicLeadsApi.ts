import { API_BASE_URL } from '../crm/api/config';

function apiBase(): string {
  return API_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
}

export type SellLeadPayload = {
  name: string;
  phone: string;
  brand: string;
  year: number | string;
  km: number | string;
  fuel: string;
  area: string;
};

export async function submitPublicSellLead(
  payload: SellLeadPayload,
): Promise<{ ok: boolean; message?: string }> {
  const url = `${apiBase()}/api/public/sell-lead`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      cache: 'no-store',
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: 'Cannot reach the server. Please try again later.' };
  }
  const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!response.ok || !data.ok) {
    return { ok: false, message: data.message ?? 'Could not submit your details.' };
  }
  return { ok: true, message: data.message ?? 'Thanks — our team will call you shortly.' };
}