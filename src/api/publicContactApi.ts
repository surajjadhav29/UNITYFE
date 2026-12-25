import { API_BASE_URL } from '../crm/api/config';

export type ContactFormPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

function apiBase(): string {
  return API_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
}

export async function submitPublicContact(
  payload: ContactFormPayload,
): Promise<{ ok: boolean; message?: string }> {
  const url = `${apiBase()}/api/public/contact`;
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
    return { ok: false, message: data.message ?? 'Could not send your message.' };
  }
  return { ok: true, message: data.message ?? 'Thank you — we received your message.' };
}