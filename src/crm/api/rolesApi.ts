import { apiFetch } from './client';

export interface ApiRole {
  id: string;
  name: string;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

export async function fetchRoles() {
  return apiFetch<{ ok: true; roles: ApiRole[] }>('/api/roles');
}

export async function fetchRole(id: string) {
  return apiFetch<{ ok: true; role: ApiRole }>(`/api/roles/${id}`);
}

export async function createRole(input: { name: string; permissions: string[] }) {
  return apiFetch<{ ok: true; role: ApiRole }>('/api/roles', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function updateRole(
  id: string,
  input: { name?: string; permissions?: string[] },
) {
  return apiFetch<{ ok: true; role: ApiRole }>(`/api/roles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export async function deleteRole(id: string) {
  return apiFetch<{ ok: true; message: string }>(`/api/roles/${id}`, {
    method: 'DELETE',
  });
}