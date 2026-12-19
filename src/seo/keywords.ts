/** Search phrases (Pune / Kondhwa used-car intent). Used in meta keywords & copy — not stuffed on-page. */
export const CORE_SEO_KEYWORDS = [
  'used cars Pune',
  'second hand cars Pune',
  'used cars Kondhwa',
  'used car dealer Kondhwa',
  'buy used car Pune',
  'sell car Pune',
  'Unity Auto Solution',
  'Unity Auto Solutions',
  'pre owned cars Maharashtra',
  'used cars NIBM',
  'used cars Undri',
  'used car showroom Pune',
] as const;

export function keywordsForRoute(pathname: string): string {
  const base: string[] = [...CORE_SEO_KEYWORDS];
  const key = pathname.replace(/\/$/, '') || '/';
  const extras: Record<string, string[]> = {
    '/': ['used cars near me Pune', 'Kondhwa car dealer'],
    '/buy': ['browse used cars Pune', 'used car inventory Kondhwa'],
    '/sell': ['sell used car Kondhwa', 'car valuation Pune'],
    '/about': ['Unity Auto Solution Kondhwa', 'used car dealer Pune'],
    '/contact': ['Unity Auto Solution contact', 'Kondhwa showroom address'],
  };
  if (key.startsWith('/cars/')) {
    base.unshift('used car for sale Pune');
  }
  return [...(extras[key] ?? []), ...base].join(', ');
}