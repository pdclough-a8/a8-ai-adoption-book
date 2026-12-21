// One command to rebuild the handbook and check the result.
//   npm run book                 handbook (author style)
//   npm run book -- --quick      legacy alias for the same build
// Close any PDF open in a viewer first: Windows will not let the build overwrite an open file.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, OUT } from './lib.mjs';

const jobs = [{ name: 'Handbook', env: { BOOK_STYLE: 'author' }, pdf: 'AI-Adoption-Handbook.pdf' }];
const startedAt = Date.now();

// Redraw the route maps included in the handbook.
const maps = spawnSync(process.execPath, [resolve(ROOT, 'scripts/book/routemap.mjs')], { stdio: 'inherit', cwd: ROOT });
if (maps.status !== 0) { console.error('Route map build failed.'); process.exit(maps.status || 1); }

const built = [];
for (const j of jobs) {
  console.log(`\n== ${j.name}`);
  const r = spawnSync(process.execPath, [resolve(ROOT, 'scripts/book/build.mjs')], { stdio: 'inherit', env: { ...process.env, ...j.env }, cwd: ROOT });
  if (r.status !== 0) { console.error(`Build failed: ${j.name}`); process.exit(r.status || 1); }
  built.push(j.pdf);
}

const stray = readdirSync(OUT).filter((f) => f.endsWith('-NEW.pdf') && statSync(resolve(OUT, f)).mtimeMs >= startedAt);
if (stray.length) console.warn(`\nA PDF was open in a viewer, so the new build was saved as: ${stray.join(', ')}. Close the viewer and run again.`);

// If a viewer held the file open the new build is the -NEW copy, so check that one.
const files = built.map((f) => { const n = resolve(OUT, f.replace(/\.pdf$/, '-NEW.pdf')); return existsSync(n) && statSync(n).mtimeMs >= startedAt ? n : resolve(OUT, f); });
if (files.some((f) => !existsSync(f))) { console.error('Expected PDF output is missing.'); process.exit(1); }
const chk = spawnSync('python', [resolve(ROOT, 'scripts/book/check-pdf.py'), ...files], { stdio: 'inherit', cwd: ROOT });
if (chk.error) { console.error('\nLayout check could not run (needs Python with pypdfium2: pip install pypdfium2).'); process.exit(1); }
if (chk.status !== 0) { console.error('\nPDF layout check failed.'); process.exit(chk.status || 1); }
console.log(`\nOutput folder: ${OUT}`);
