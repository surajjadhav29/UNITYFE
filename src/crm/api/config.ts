/** API origin; empty uses same host (Vite dev proxy → backend). */
export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');