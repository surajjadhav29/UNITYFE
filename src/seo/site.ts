import { BUSINESS } from '../data/business';

export const SITE_NAME = BUSINESS.name;
export const SITE_DEFAULT_TITLE = `${SITE_NAME} — Used Cars in Kondhwa, Pune`;
export const SITE_DEFAULT_DESCRIPTION =
  'Unity Auto Solution — trusted used car dealer in Kondhwa, Pune. Buy & sell second hand cars with yard inspection, test drives at Shreehans Nagar, transparent pricing, EMI guidance & paperwork help across NIBM, Undri & Pune.';

/** Set `VITE_SITE_URL` in production for canonical URLs and structured data. */
export function siteOrigin(): string {
  const fromEnv = import.meta.env.VITE_SITE_URL;
  if (typeof fromEnv === 'string' && fromEnv.length > 0) {
    return fromEnv.replace(/\/$/, '');
  }
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return '';
}

export function absoluteUrl(path: string): string {
  const base = siteOrigin();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${normalized}` : normalized;
}