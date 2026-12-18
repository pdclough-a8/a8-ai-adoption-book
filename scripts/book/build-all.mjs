// One command to rebuild the books and check the result.
//   npm run book                 handbook + concise guide (author style)
//   npm run book -- --quick      handbook only
// Close any PDF open in a viewer first: Windows will not let the build overwrite an open file.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, OUT } from './lib.mjs';

const args = process.argv.slice(2);
const quick = args.includes('--quick');
const jobs = [{ name: 'Handbook', env: { BOOK_STYLE: 'author' }, pdf: 'AI-Adoption-Handbook.pdf' }];
if (!quick) jobs.push({ name: 'Concise guide', env: { BOOK_STYLE: 'author', BOOK: 'reference' }, pdf: 'AI-Adoption-Concise-Guide.pdf' });

// The concise guide includes the route map pages, so redraw them first.
spawnSync(process.execPath, [resolve(ROOT, 'scripts/book/routemap.mjs')], { stdio: 'inherit', cwd: ROOT });

const built = [];
for (const j of jobs) {
  console.log(`\n== ${j.name}`);
  const r = spawnSync(process.execPath, [resolve(ROOT, 'scripts/book/build.mjs')], { stdio: 'inherit', env: { ...process.env, ...j.env }, cwd: ROOT });
  if (r.status !== 0) { console.error(`Build failed: ${j.name}`); process.exit(r.status || 1); }
  built.push(j.pdf);
}

const stray = readdirSync(OUT).filter((f) => f.endsWith('-NEW.pdf'));
if (stray.length) console.warn(`\nA PDF was open in a viewer, so the new build was saved as: ${stray.join(', ')}. Close the viewer and run again.`);

// If a viewer held the file open the new build is the -NEW copy, so check that one.
const files = built.map((f) => { const n = resolve(OUT, f.replace(/\.pdf$/, '-NEW.pdf')); return existsSync(n) ? n : resolve(OUT, f); }).filter(existsSync);
const chk = spawnSync('python', [resolve(ROOT, 'scripts/book/check-pdf.py'), ...files], { stdio: 'inherit', cwd: ROOT });
if (chk.error) console.warn('\nLayout check skipped (needs Python with pypdfium2: pip install pypdfium2).');
console.log(`\nOutput folder: ${OUT}`);
