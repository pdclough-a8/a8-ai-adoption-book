// Shared helpers for the marketing book and flyer builds.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export const ROOT = resolve(import.meta.dirname, '..', '..');
export const IMG = (f) => pathToFileURL(resolve(ROOT, 'public', 'images', f)).href;
export const OUT = resolve(ROOT, 'internal', 'marketing');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const base = ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer'];

export function toPdf(htmlPath, pdfPath) {
  // Print to a scratch file first: a PDF that is open in a viewer cannot be overwritten in place on Windows.
  const tmp = resolve(OUT, '_work', 'print.tmp.pdf');
  mkdirSync(resolve(OUT, '_work'), { recursive: true });
  const before = existsSync(tmp) ? statSync(tmp).mtimeMs : 0;
  // --generate-pdf-document-outline turns the headings into PDF bookmarks, so readers can jump between parts, chapters and sections.
  execFileSync(EDGE, [...base, '--generate-pdf-document-outline', `--print-to-pdf=${tmp}`, pathToFileURL(htmlPath).href], { stdio: 'ignore', timeout: 300000 });
  // On some machines the msedge.exe launcher returns before the PDF is written, so wait for a new file whose size has settled.
  const deadline = Date.now() + 300000;
  let last = -1;
  for (;;) {
    const size = existsSync(tmp) && statSync(tmp).mtimeMs > before ? statSync(tmp).size : 0;
    if (size > 0 && size === last) break;
    if (Date.now() > deadline) throw new Error('Edge did not write the PDF');
    last = size;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500);
  }
  execFileSync('python', [resolve(ROOT, 'scripts', 'book', 'fix-outline.py'), htmlPath, tmp], { stdio: 'ignore' });
  if (pdfPath) publishPdf(pdfPath);
}

// Copy the last printed PDF to its output name.
export function publishPdf(pdfPath) {
  const tmp = resolve(OUT, '_work', 'print.tmp.pdf');
  try { copyFileSync(tmp, pdfPath); } catch (e) {
    const alt = pdfPath.replace(/\.pdf$/, '-NEW.pdf');
    copyFileSync(tmp, alt);
    console.warn(`Could not overwrite ${pdfPath} (${e.code}); is it open in a viewer? Wrote ${alt} instead.`);
  }
}

export function toPng(htmlPath, pngPath, w, h) {
  execFileSync(EDGE, [...base, `--screenshot=${pngPath}`, `--window-size=${w},${h}`, '--hide-scrollbars', pathToFileURL(htmlPath).href], { stdio: 'ignore', timeout: 120000 });
}

// A8 brand tokens, matching src/styles/global.css and print.css
export const BRAND = `
:root{--ink:#0b0b0b;--soft:#3d4246;--mute:#5d6878;--line:#dfe3ea;--paper:#f6f7f9;--dark:#1d2125;--accent:#ff5c35;--blue:#0a4fb0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;color:#1c2430;-webkit-print-color-adjust:exact;print-color-adjust:exact}
`;
