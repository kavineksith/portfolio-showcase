// bump-latest.mjs — bring every workspace's deps to the absolute latest version
// using npm-check-updates, then reinstall. Reports the before/after diff per package.
// This subsumes all Dependabot major-bump PRs in one pass.
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const CACHE = join(ROOT, '..', '.npm-cache');
const dirs = ['.'];
for (const d of readdirSync(join(ROOT, 'sources'))) {
  if (existsSync(join(ROOT, 'sources', d, 'package.json'))) dirs.push(join('sources', d));
}

const readPkg = (dir) => JSON.parse(readFileSync(join(ROOT, dir, 'package.json'), 'utf8'));
const allDeps = (j) => ({ ...(j.dependencies || {}), ...(j.devDependencies || {}) });
const NPM = `npm --cache "${CACHE}"`;

for (const dir of dirs) {
  const before = allDeps(readPkg(dir));
  console.log(`\n########## ${dir} ##########`);
  try {
    execSync('npx --yes npm-check-updates -u --target latest --dep prod,dev', {
      cwd: join(ROOT, dir), stdio: 'inherit', timeout: 200000,
    });
  } catch (e) { console.error(`  ncu failed: ${String(e.message).slice(0, 140)}`); }
  try {
    execSync(`${NPM} install --no-audit --no-fund --legacy-peer-deps --prefer-offline`, {
      cwd: join(ROOT, dir), stdio: 'inherit', timeout: 360000,
    });
  } catch (e) { console.error(`  install failed: ${String(e.message).slice(0, 180)}`); }
  const after = allDeps(readPkg(dir));
  const changed = Object.keys({ ...before, ...after }).filter((k) => before[k] !== after[k]);
  console.log(`  -- ${changed.length} packages changed --`);
  for (const k of changed) console.log(`    ${k}: ${before[k] || '(new)'} -> ${after[k] || '(removed)'}`);
}
console.log('\n=== bump-latest done ===');
