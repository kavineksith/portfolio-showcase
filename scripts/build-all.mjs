// build-all.mjs
// Installs + builds every React/Vite app under sources/ and copies the static
// `dist/` output into projects/<slug>/ (the directory served by GitHub Pages).
// Continues on per-app failure and prints a summary at the end.
import { readdirSync, existsSync, rmSync, cpSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const SRC = join(ROOT, 'sources');
const OUT = join(ROOT, 'projects');
const CACHE = join(ROOT, '..', '.npm-cache');

const ROBOTS = (slug) => `User-agent: *
Allow: /

# Part of the Web Showcase gallery.
# Project: ${slug}
Sitemap: ./sitemap.xml
`;

const APPS = readdirSync(SRC).filter(
  (d) => existsSync(join(SRC, d, 'package.json')) && existsSync(join(SRC, d, 'vite.config.ts')),
);

console.log(`Found ${APPS.length} apps to build: ${APPS.join(', ')}`);

const results = [];
for (const slug of APPS) {
  const dir = join(SRC, slug);
  console.log(`\n########## ${slug} ##########`);
  try {
    if (!existsSync(join(dir, 'node_modules'))) {
      console.log(`-- npm install --`);
      execSync(`npm install --no-audit --no-fund --prefer-offline --legacy-peer-deps --cache "${CACHE}"`, {
        cwd: dir, stdio: 'inherit', env: { ...process.env, CI: 'true' }, timeout: 240000,
      });
    } else {
      console.log(`-- npm install (skipped: node_modules present) --`);
    }
    console.log(`-- vite build --`);
    execSync(`npm run build`, { cwd: dir, stdio: 'inherit', timeout: 180000 });

    const dist = join(dir, 'dist');
    if (!existsSync(join(dist, 'index.html'))) throw new Error('build produced no index.html in dist/');
    const dest = join(OUT, slug);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dest, { recursive: true });
    cpSync(dist, dest, { recursive: true });
    writeFileSync(join(dest, 'robots.txt'), ROBOTS(slug));
    results.push([slug, 'OK']);
  } catch (e) {
    console.error(`!! ${slug} FAILED: ${e.message}`);
    results.push([slug, 'FAIL']);
  }
}

console.log('\n=== BUILD SUMMARY ===');
let ok = 0, fail = 0;
for (const [s, r] of results) { console.log(`${r}\t${s}`); r === 'OK' ? ok++ : fail++; }
console.log(`\n${ok} ok, ${fail} failed of ${results.length}`);
if (fail > 0) process.exitCode = 1;
