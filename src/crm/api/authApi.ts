import type { CrmUser, UserRole } from '../types/crm.types';
import { apiFetch } from './client';

export interface ApiAuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'manager' | 'salesperson';
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export function mapApiUserToCrmUser(apiUser: ApiAuthUser): CrmUser {
  const role: UserRole =
    apiUser.role === 'salesperson'
      ? 'sales'
      : apiUser.role === 'manager'
        ? 'manager'
        : 'admin';

  return {
    id: apiUser.id,
    name: apiUser.name,
    email: apiUser.email,
    phone: apiUser.phone ?? '',
    role,
    status: apiUser.status,
    password: '',
    createdAt: apiUser.createdAt,
  };
}

export async function loginWithApi(email: string, password: string) {
  return apiFetch<{ ok: true; token: string; user: ApiAuthUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchCurrentUser() {
  return apiFetch<{ ok: true; user: ApiAuthUser }>('/api/auth/me');
}