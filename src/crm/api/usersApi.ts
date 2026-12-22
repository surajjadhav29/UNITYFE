import { apiFetch } from './client';
import type { CrmUser, UserRole } from '../types/crm.types';
import { mapApiUserToCrmUser, type ApiAuthUser } from './authApi';

export interface ApiUserRecord extends ApiAuthUser {
  roleId?: string | null;
  assignedRole?: {
    id: string;
    name: string;
    permissions?: string[];
  } | null;
}

function mapAuthRoleToCrm(role: ApiUserRecord['role']): UserRole {
  if (role === 'manager') return 'manager';
  if (role === 'admin') return 'admin';
  return 'sales';
}

export function mapApiUserRecordToCrmUser(user: ApiUserRecord): CrmUser & {
  roleId: string | null;
  assignedRoleName: string | null;
} {
  const base = mapApiUserToCrmUser(user);
  return {
    ...base,
    role: mapAuthRoleToCrm(user.role),
    roleId: user.roleId ?? user.assignedRole?.id ?? null,
    assignedRoleName: user.assignedRole?.name ?? null,
  };
}

export async function fetchUsers() {
  return apiFetch<{ ok: true; users: ApiUserRecord[] }>('/api/users');
}

export async function createApiUser(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
  roleId: string;
  status?: 'active' | 'inactive';
}) {
  return apiFetch<{ ok: true; user: ApiUserRecord }>('/api/users', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function updateApiUser(
  id: string,
  input: {
    name?: string;
    email?: string;
    password?: string;
    phone?: string;
    roleId?: string;
    status?: 'active' | 'inactive';
  },
) {
  return apiFetch<{ ok: true; user: ApiUserRecord }>(`/api/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export async function deleteApiUser(id: string) {
  return apiFetch<{ ok: true }>(`/api/users/${id}`, {
    method: 'DELETE',
  });
}