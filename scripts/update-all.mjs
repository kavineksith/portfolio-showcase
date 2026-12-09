// update-all.mjs — sync, audit-fix, and update every workspace (root + sources/*).
// Reports before/after vulnerability counts. Uses --legacy-peer-deps for React 19.
import { readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const CACHE = join(ROOT, '..', '.npm-cache');
const dirs = ['.'];
for (const d of readdirSync(join(ROOT, 'sources'))) {
  if (existsSync(join(ROOT, 'sources', d, 'package.json'))) dirs.push(join('sources', d));
}

function auditCount(dir) {
  try {
    const out = execSync('npm audit --json', { cwd: join(ROOT, dir), stdio: ['ignore', 'pipe', 'ignore'] }).toString();
    const m = JSON.parse(out).metadata?.vulnerabilities || {};
    return (m.critical || 0) + (m.high || 0) + (m.moderate || 0) + (m.low || 0);
  } catch (e) {
    const s = (e.stdout && e.stdout.toString()) || '';
    try { const m = JSON.parse(s).metadata?.vulnerabilities || {}; return (m.critical||0)+(m.high||0)+(m.moderate||0)+(m.low||0); } catch { return '?'; }
  }
}

const NPM = `npm --cache "${CACHE}"`;
const report = [];
for (const dir of dirs) {
  console.log(`\n########## ${dir} ##########`);
  const before = auditCount(dir);
  console.log(`  before: ${before} vulnerabilities`);
  try {
    console.log(`  -- npm install (sync) --`);
    execSync(`${NPM} install --no-audit --no-fund --legacy-peer-deps --prefer-offline`, { cwd: join(ROOT, dir), stdio: 'inherit', timeout: 240000 });
    console.log(`  -- npm audit fix --`);
    try { execSync(`${NPM} audit fix --legacy-peer-deps --prefer-offline`, { cwd: join(ROOT, dir), stdio: 'inherit', timeout: 180000 }); }
    catch (e) { console.log(`  audit fix note: ${String(e.message).slice(0, 120)}`); }
    console.log(`  -- npm update --`);
    execSync(`${NPM} update --legacy-peer-deps --prefer-offline`, { cwd: join(ROOT, dir), stdio: 'inherit', timeout: 180000 });
  } catch (e) {
    console.error(`  !! update failed: ${String(e.message).slice(0, 160)}`);
  }
  const after = auditCount(dir);
  console.log(`  after: ${after} vulnerabilities`);
  report.push({ dir, before, after });
}

console.log('\n=== UPDATE SUMMARY ===');
let b = 0, a = 0;
for (const r of report) { console.log(`  ${r.dir.padEnd(40)} ${String(r.before).padStart(4)} -> ${String(r.after).padStart(4)}`); b += Number(r.before)||0; a += Number(r.after)||0; }
console.log(`\nTotal: ${b} -> ${a} vulnerabilities`);
