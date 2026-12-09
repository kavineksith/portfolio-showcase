// sitemap.mjs — generates sitemap.xml from assets/projects.json.
// Usage: node scripts/sitemap.mjs [BASE_URL]
//   BASE_URL defaults to the placeholder below; the deploy workflow passes the
//   real GitHub Pages origin so the deployed sitemap is always correct.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const BASE = (process.argv[2] || 'https://kavineksith.github.io/portfolio-showcase/').replace(/\/$/, '') + '/';
const projects = JSON.parse(readFileSync(join(ROOT, 'assets', 'projects.json'), 'utf8'));

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: BASE, priority: '1.0', changefreq: 'weekly' },
  ...projects.map((p) => ({ loc: BASE + p.path, priority: '0.8', changefreq: 'monthly' })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

writeFileSync(join(ROOT, 'sitemap.xml'), xml);
console.log(`Wrote sitemap.xml with ${urls.length} URLs (base: ${BASE})`);
