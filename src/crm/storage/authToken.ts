export const CRM_AUTH_TOKEN_KEY = 'unity-crm-auth-token';

export function loadAuthToken(): string | null {
  try {
    return sessionStorage.getItem(CRM_AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function saveAuthToken(token: string): void {
  sessionStorage.setItem(CRM_AUTH_TOKEN_KEY, token);
}

export function clearAuthToken(): void {
  sessionStorage.removeItem(CRM_AUTH_TOKEN_KEY);
}