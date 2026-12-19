import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const carsSource = readFileSync(join(root, 'src/data/cars.ts'), 'utf8');
const ids = [...carsSource.matchAll(/id:\s*'([^']+)'/g)].map((match) => match[1]);

const base = (process.env.VITE_SITE_URL || '').replace(/\/$/, '');
const loc = (path) => (base ? `${base}${path}` : path);

const staticPaths = ['/', '/buy', '/sell', '/about', '/contact'];
const urls = [...staticPaths, ...ids.map((id) => `/cars/${id}`)];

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
console.log(`sitemap.xml: ${urls.length} URLs${base ? ` (${base})` : ' (set VITE_SITE_URL for absolute loc)'}`);