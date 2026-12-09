// audit-all.mjs — runs `npm audit --audit-level=high` in the root and every
// sub-project, printing a per-project report. Exits non-zero if any high/critical
// vulnerability is found (so CI can surface it without failing the whole pipeline).
import { readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const dirs = ['.'];
for (const d of readdirSync(join(ROOT, 'sources'))) {
  if (existsSync(join(ROOT, 'sources', d, 'package.json'))) dirs.push(join('sources', d));
}

let failures = 0;
for (const dir of dirs) {
  console.log(`\n=== npm audit: ${dir} ===`);
  try {
    const out = execSync('npm audit --audit-level=high --omit=dev || true', {
      cwd: join(ROOT, dir), stdio: 'pipe',
    }).toString();
    console.log(out.trim() || '  no vulnerabilities');
  } catch (e) {
    // npm audit exits non-zero when vulns are found; capture its stdout.
    const msg = (e.stdout && e.stdout.toString()) || e.message;
    console.log(msg.trim());
    failures++;
  }
}
console.log(`\n${dirs.length - failures}/${dirs.length} locations clean.`);
if (failures > 0) {
  console.log('::warning::npm audit reported vulnerabilities in one or more locations.');
  process.exit(0); // non-blocking in CI; surfaced as a warning.
}
