import { SITE_DEFAULT_DESCRIPTION, SITE_DEFAULT_TITLE } from './site';

export type StaticRouteMeta = {
  title: string;
  description: string;
  path: string;
};

export const STATIC_ROUTE_META: Record<string, StaticRouteMeta> = {
  '/': {
    title: 'Used Cars in Kondhwa, Pune | Unity Auto Solution',
    description: SITE_DEFAULT_DESCRIPTION,
    path: '/',
  },
  '/buy': {
    title: 'Buy Used Cars in Pune — Kondhwa Showroom',
    description:
      'Browse second hand cars at Unity Auto Solution, Kondhwa Pune. Filter by budget, fuel & body type; visit Shreehans Nagar for inspection, test drive & clear on-road prices.',
    path: '/buy',
  },
  '/sell': {
    title: 'Sell Your Car in Pune — Fair Price at Kondhwa',
    description:
      'Sell your used car in Pune with doorstep evaluation, fair market offers & RC transfer support at Unity Auto Solution, Kondhwa — no hidden charges.',
    path: '/sell',
  },
  '/about': {
    title: 'About Unity Auto Solution — Kondhwa Used Car Dealer',
    description:
      'Unity Auto Solution is a Kondhwa, Pune used car showroom at Shreehans Nagar. Meet the team, see the yard & learn how we help buyers and sellers.',
    path: '/about',
  },
  '/contact': {
    title: 'Contact Unity Auto Solution — Kondhwa Pune Showroom',
    description:
      'Call, WhatsApp or visit Unity Auto Solution, Kondhwa Pune. Showroom hours, Google Maps directions & address for used car enquiries.',
    path: '/contact',
  },
  '/cars': {
    title: 'Browse Used Cars in Pune',
    description:
      'Explore pre-owned cars at Unity Auto Solution, Kondhwa. Redirects to live stock with prices, km & photos.',
    path: '/buy',
  },
};

export function metaForPath(pathname: string): StaticRouteMeta {
  const key = pathname.replace(/\/$/, '') || '/';
  return (
    STATIC_ROUTE_META[key] ?? {
      title: SITE_DEFAULT_TITLE.replace(` — Used Cars in Kondhwa, Pune`, ''),
      description: SITE_DEFAULT_DESCRIPTION,
      path: key,
    }
  );
}