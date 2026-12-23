import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apiBase = (process.env.VITE_API_URL || process.env.API_URL || 'http://127.0.0.1:5000')
  .replace(/\/$/, '');

let carIds = [];
try {
  const response = await fetch(`${apiBase}/api/public/cars?limit=100`);
  const data = await response.json();
  if (response.ok && data.ok && Array.isArray(data.cars)) {
    carIds = data.cars.map((car) => car.id).filter(Boolean);
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`sitemap: could not load cars from ${apiBase} — ${message}`);
}

const base = (process.env.VITE_SITE_URL || '').replace(/\/$/, '');
const loc = (path) => (base ? `${base}${path}` : path);

const staticPaths = ['/', '/buy', '/sell', '/about', '/contact'];
const urls = [...staticPaths, ...carIds.map((id) => `/cars/${id}`)];

const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${loc(path)}</loc>
    <changefreq>weekly</changefreq>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), body, 'utf8');
console.log(
  `sitemap.xml: ${urls.length} URLs (${carIds.length} cars)${base ? ` @ ${base}` : ' — set VITE_SITE_URL for absolute loc'}`,
);