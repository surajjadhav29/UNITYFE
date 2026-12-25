import { API_BASE_URL } from './config';
import { loadAuthToken } from '../storage/authToken';
import { ApiError } from './client';

export interface ContactSubmissionRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactSubmissionsListResponse {
  ok: boolean;
  submissions: ContactSubmissionRecord[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

function authHeaders(): Headers {
  const headers = new Headers({ Accept: 'application/json' });
  const token = loadAuthToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  return headers;
}

export async function fetchContactSubmissions(params?: {
  page?: number;
  limit?: number;
}): Promise<ContactSubmissionsListResponse> {
  const q = new URLSearchParams();
  if (params?.page) q.set('page', String(params.page));
  if (params?.limit) q.set('limit', String(params.limit));
  const qs = q.toString();

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/contact-submissions${qs ? `?${qs}` : ''}`, {
      headers: authHeaders(),
      cache: 'no-store',
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server.');
  }

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
  };
  if (!response.ok) {
    throw new ApiError(response.status, data.message ?? `Request failed (${response.status})`);
  }
  return data as ContactSubmissionsListResponse;
}