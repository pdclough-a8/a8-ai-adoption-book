// Marketing template for the concise guide (BOOK=reference): cover, contents, about, part dividers, body pages and back page.
// Layout, colours and sizes are taken from "WIP AI Adoption Guide (example).pdf". The Handbook does not use this file.
// Fonts: the template uses Inter (open licence, bundled in assets/guide/fonts) and Neue Montreal (licensed). Inter stands in for Neue Montreal until the licensed files are supplied.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib.mjs';

const A = (f) => pathToFileURL(resolve(ROOT, 'scripts', 'book', 'assets', 'guide', f)).href;
export const EDITION = 'November 2026';
export const GUIDE_TITLE = "A Practitioner's Guide to AI Adoption";
export const GUIDE_STRAP = 'What adopting AI means and how strategy, readiness, people, governance and delivery fit together.';

export const PARTS_G = [
  { key: 'What AI adoption means', label: 'Part 1: Foundations', title: ['Part 1:', 'Foundations'], color: '#ff5c35', text: '#142445', img: 'pattern-orange.png', pos: 'left:-55.2mm;width:265.1mm;opacity:1' },
  { key: 'AI strategy', label: 'Part 2: Putting it into Practice', title: ['Part 2:', 'Putting it into Practice'], color: '#142445', text: '#fff', img: 'pattern-dark.png', pos: 'left:-10mm;width:219.9mm;opacity:1' },
  { key: 'The AI adoption checklist', label: 'Part 3: Checklist, Documents & Glossary', title: ['Part 3:', 'Checklist, Documents', '& Glossary'], color: '#0052ab', text: '#fff', img: 'pattern-dark.png', pos: 'left:-10mm;width:219.9mm;opacity:1' },
];

// Section titles in the template are in Title Case. This is display only; the Markdown keeps its own wording.
const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with']);
export function titleCase(t) {
  let first = true;
  return t.replace(/[A-Za-z0-9][A-Za-z0-9'-]*/g, (w, off) => {
    const afterColon = /:\s*$/.test(t.slice(0, off));
    const keep = /[A-Z0-9]/.test(w.slice(1)) || /^[A-Z]{2,}/.test(w); // AI, ISO, ChatGPT stay as written
    const cap = first || afterColon || !SMALL.has(w.toLowerCase());
    first = false;
    if (keep) return w;
    return cap ? w.replace(/(^|-)([a-z])/g, (_, p, c) => p + c.toUpperCase()) : w.toLowerCase();
  });
}

const foot = (cls = '') => `<div class="ft ${cls}"><div><b>ANALYTICS8 UK &amp; EMEA</b><br>WWW.ANALYTICS8.CO.UK</div><div class="r"><b>AI ADOPTION GUIDE</b><br>${EDITION.toUpperCase()}</div></div>`;

export function guideCover() {
  return `<section class="gc bleed"><div class="bar"></div><img class="logo" src="${A('logo-dark.png')}" alt="Analytics8">
  <h1>A Practitioner&rsquo;s<br>Guide to<br>AI Adoption</h1><p class="sub">${GUIDE_STRAP}</p>
  <div class="photo"><img src="${A('cover-london.png')}" alt=""><div class="fade"></div></div>${foot('light')}</section>`;
}

export function guideDivider(p) {
  return `<section class="gd bleed" style="--c:${p.color};--t:${p.text}"><div class="bar"></div>
  <h1>${p.title.join('<br>')}</h1><p class="sub">${GUIDE_TITLE}</p>
  <div class="low"><img src="${A(p.img)}" alt="" style="${p.pos}"></div>${foot('d')}</section>`;
}

export function guideAbout() {
  return `<section class="ga bleed"><div class="in"></div><img class="logo" src="${A('logo-dark.png')}" alt="Analytics8"><h2 class="pg">About us</h2>
  <div class="l"><p class="b">Where most consultancies stop at strategy, or hand-off at execution, we stay the course and ensure your data and AI investments actually pay back.</p>
  <p>We bridge the &#8216;strategy to impact&#8217; gap; here for the complete journey from strategy through execution to enablement. No handoffs or loss in translation, just data and AI solutions that drive measurable business impact.</p>
  <p>We&#8217;ve been pioneering data and analytics solutions for over twenty years. Globally, we&#8217;ve worked with over 900 clients with a 180+ strong team. In the UK, we work with ambitious companies looking to transform their data, analytics and AI capabilities.</p>
  <p>Find out more about our services, the work we do and our brilliant team at <a href="https://www.analytics8.co.uk">www.analytics8.co.uk</a></p></div>
  <div class="rule"></div>
  <div class="r"><img src="${A('author.jpg')}" alt="Paul Clough"><p class="n">Author: Paul Clough</p>
  <p>Paul is the Lead Data Science and AI Consultant at Analytics8 and Emeritus Professor at the University of Sheffield.</p>
  <p>He has more than 25 years&#8217; experience helping organisations discover, analyse and use data in sectors including the public sector, financial services, retail, education and the humanities.</p>
  <p>Paul&#8217;s expertise covers data analysis and modelling, AI and machine learning, data mining, evaluation, and data and AI ethics and governance.</p></div>${foot('dk')}</section>`;
}

export function guideBack() {
  return `<section class="gb bleed"><div class="bar"></div><img class="pat" src="${A('pattern-dark.png')}" alt=""><img class="logo" src="${A('logo-white.png')}" alt="Analytics8">
  <div class="t"><h2>Thanks for reading</h2><p>We hope you&#8217;ve found our AI Adoption guide thought-provoking. If you&#8217;d like to discuss an aspect further, our team are happy to arrange an initial, complimentary consultation.</p>
  <h2>Get in touch</h2><p>Analytics8<br>210 Euston Road<br>London<br>NW1 2DA</p><p>enquiries@analytics8.co.uk<br>+44 (0)203 6173 723</p></div>${foot('d')}</section>`;
}

const F = (w, s, f) => `@font-face{font-family:Inter;font-weight:${w};font-style:${s};src:url(${A('fonts/' + f)}) format('woff2')}`;
const MB = 'font-family:Inter,Arial,sans-serif;font-weight:600;font-size:9pt;line-height:1.4;letter-spacing:.04em;color:#1f2024;vertical-align:bottom;padding:0 0 7.5mm;border-bottom:4.5mm solid #ff5c35';
const PF = `@bottom-left{content:"ANALYTICS8 UK & EMEA\\A WWW.ANALYTICS8.CO.UK";white-space:pre;${MB}}
 @bottom-right{content:"AI ADOPTION GUIDE\\A ${EDITION.toUpperCase()}";white-space:pre;text-align:right;${MB}}
 @bottom-center{content:counter(page);text-align:center;${MB}}`;

export const GUIDE_CSS = `
${F(300, 'normal', 'inter-latin-300-normal.woff2')}${F(400, 'normal', 'inter-latin-400-normal.woff2')}${F(400, 'italic', 'inter-latin-400-italic.woff2')}${F(600, 'normal', 'inter-latin-600-normal.woff2')}${F(700, 'normal', 'inter-latin-700-normal.woff2')}${F(700, 'italic', 'inter-latin-700-italic.woff2')}
:root{--o:#ff5c35;--n:#142445;--b:#0052ab;--ink:#1f2024;--g:#f2f2f2;--rule:#6f8093}
@page g{size:A4;margin:21mm 21mm 30mm;background:#fff;${PF}}
@page gt{size:A4;margin:21mm 21mm 30mm;background:#f2f2f2;${PF}}
html,body{font-family:Inter,Arial,sans-serif;font-size:11pt;line-height:1.42;color:#000}
h1,h2,h3,h4{font-family:Inter,Arial,sans-serif}
.ft{position:absolute;left:21mm;right:21mm;bottom:12mm;display:flex;justify-content:space-between;font-size:9pt;line-height:1.4;letter-spacing:.04em;z-index:3}
.ft .r{text-align:right}.ft b{font-weight:700}
.ft.light,.ft.d{color:#f2f2f2}.ft.dk{color:#1f2024}
.gc,.gd,.ga,.gb{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;font-weight:400}
.gc .bar,.gd .bar{position:absolute;left:21mm;top:0;width:168mm;height:4.5mm;background:var(--c,#ff5c35)}
.gc .logo{position:absolute;left:112.5mm;top:21mm;width:76.5mm}
.gc h1,.gd h1{position:absolute;left:21mm;margin:0;font-size:48pt;line-height:1.02;letter-spacing:-.03em;font-weight:700;color:var(--o)}
.gc h1{top:66mm}
.gc .sub,.gd .sub{position:absolute;left:21mm;margin:0;font-size:17.5pt;line-height:1.2;letter-spacing:-.01em;font-weight:300;color:var(--ink);width:175mm}
.gc .sub{top:123mm;width:175mm}
.gc .photo{position:absolute;left:0;top:148.5mm;width:210mm;height:148.5mm;overflow:hidden}
.gc .photo img{width:100%;height:100%;object-fit:cover;object-position:95% 50%;display:block}
.gc .fade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(40,18,10,0) 55%,rgba(40,18,10,.05) 60%,rgba(40,18,10,.12) 70%,rgba(40,18,10,.25) 80%,rgba(40,18,10,.77) 90%,rgba(40,18,10,.92) 100%)}
.gd{background:#fff}
.gd h1{bottom:calc(297mm - 124mm)}
.gd .sub{top:129mm}
.gd .low{position:absolute;left:0;top:148.5mm;width:210mm;height:148.5mm;background:var(--c);overflow:hidden}
.gd .low img{position:absolute;top:0;height:148.4mm}
.gd .ft{color:var(--t)}
.ga{background:var(--o)}.ga .in{position:absolute;inset:6mm;background:#fff}
.ga .logo{position:absolute;left:124.9mm;top:21mm;width:64mm}
.ga h2.pg{position:absolute;left:21mm;top:21mm;margin:0;font-size:30pt;letter-spacing:-.03em;font-weight:700;color:var(--o)}
.ga .l{position:absolute;left:21mm;top:50mm;width:88mm;font-size:12pt;line-height:1.38}
.ga .l p{margin:0 0 6mm}.ga .l p.b{font-size:14pt;font-weight:700;color:var(--n)}.ga .l a{color:var(--o);font-weight:700;text-decoration:none}
.ga .rule{position:absolute;left:115.7mm;top:50mm;width:.7mm;height:205mm;background:var(--ink)}
.ga .r{position:absolute;left:126mm;top:50mm;width:65mm;font-size:11pt;line-height:1.3;color:var(--n)}
.ga .r img{width:65mm;height:86.6mm;object-fit:cover;display:block;margin:0 0 5mm}.ga .r p{margin:0 0 4mm}.ga .r .n{font-size:14pt;font-weight:700;color:var(--ink);margin-bottom:3mm}
.gb{background:var(--n);color:#fff}
.gb .pat{position:absolute;left:-224.5mm;top:0;width:439.7mm;height:297mm}
.gb .logo{position:absolute;left:112mm;top:21mm;width:77mm}
.gb .t{position:absolute;left:21mm;top:76mm;width:72mm}
.gb h2{margin:0 0 5mm;font-size:18pt;letter-spacing:-.01em;font-weight:700}.gb .t p{margin:0 0 7mm;font-size:14pt;line-height:1.38}.gb h2:nth-of-type(2){margin-top:14mm}
.gb .bar{position:absolute;left:21mm;bottom:0;width:168mm;height:4.5mm;background:var(--o)}
/* front pages */
.gf{break-before:page;page:g;font-size:10.5pt;line-height:1.38}
.gf h2.pg,.toc h2.pg{font-size:30pt;line-height:1.05;letter-spacing:-.03em;font-weight:700;color:var(--o);margin:0 0 9mm}
.gf .lede{font-size:14pt;font-weight:700;color:var(--n);line-height:1.3;margin:0 0 4mm}
.gf p{margin:0 0 4mm}
.gf .note{background:var(--g);border:.5pt solid #000;padding:3.5mm 5mm;margin:4mm 0;font-size:10.5pt;line-height:1.36}
.gf .note b:first-child{color:var(--o)}
.gf .note.plain b:first-child{color:#000}
.gf .small{font-size:9pt;line-height:1.35;color:var(--rule);margin:0 0 2.5mm}
.toc{break-before:page;page:gt;position:relative}
.toc .logo{position:absolute;right:0;top:0;width:64mm}
.toc h2.pg{margin-bottom:14mm}
.toc .tpart{margin:9mm 0 0;font-weight:700;font-size:14pt;letter-spacing:0;text-transform:uppercase;color:var(--ink);padding:0 0 2.5mm}
.toc .tpart+ .tr{border-top:.5pt solid var(--o)}
.toc a.tr,.toc .tr{display:flex;justify-content:space-between;gap:6mm;padding:1.9mm 1.5mm;font-size:12pt;line-height:1.25;color:var(--ink);text-decoration:none;border-bottom:.5pt solid var(--rule)}
.toc .tt{flex:1}.toc .tp{color:var(--ink)}
/* body */
.chapter{break-before:page;page:g}
.pt{break-before:page;font-size:30pt;line-height:1.05;letter-spacing:-.03em;font-weight:700;color:var(--o);margin:0 0 9mm}
.prose h2{font-size:14pt;line-height:1.3;font-weight:700;color:var(--ink);border:0;padding:0;margin:0 0 5mm;letter-spacing:0}
.sec h2{margin-top:10mm;break-after:avoid}.sec>.pt+h2{margin-top:0}
.prose h3{font-size:12pt;line-height:1.3;font-weight:700;color:var(--n);margin:6mm 0 2mm;break-after:avoid}
.prose h4{font-size:11pt;font-weight:700;color:var(--ink);text-transform:none;letter-spacing:0;margin:4mm 0 1mm}
.prose p{margin:0 0 4.2mm}
.prose ul,.prose ol{padding-left:6mm;margin:0 0 3.5mm}.prose li{margin:0 0 1.2mm}
.prose li::marker{color:#000;font-weight:400}
.prose blockquote,.note{background:var(--g);border:.5pt solid #000;padding:4mm 5mm;margin:5mm 0;font-size:11pt}
.prose table{font-size:9.5pt;border-collapse:separate;border-spacing:0}
.prose th{background:var(--o);color:#fff;font-weight:700;border:0;border-right:1.5mm solid #fff;padding:2.2mm 3mm;vertical-align:middle}
.prose td{background:var(--g);border:0;border-right:1.5mm solid #fff;border-bottom:1.5mm solid #fff;padding:2mm 3mm}
.prose th:last-child,.prose td:last-child{border-right:0}
.kt{background:var(--n);color:#fff;padding:6mm 8mm 3mm;margin:5mm 0}.kt li{break-inside:avoid}.kt h3{break-after:avoid}
.kt h3{color:#fff;margin:0 0 3mm}.kt li::marker{color:#fff}.kt ul{margin:0}
.prose a{text-decoration-color:var(--o)}
.sec.tight{font-size:10.3pt;line-height:1.36}.sec.tight .prose p,.sec.tight p{margin-bottom:3.4mm}.sec.tight table{font-size:9pt}.sec.tight td,.sec.tight th{padding-top:1.5mm;padding-bottom:1.5mm}
.cb{border-color:var(--ink)}
.start{background:var(--o);color:#fff}
.fig figcaption,.prose .url{color:var(--rule)}
.routemap{page:bleed}
`;

// Wrap each "Key takeaways" list in the navy callout from the template.
export const callouts = (html) => html.replace(/(<h3[^>]*>\s*Key takeaways\s*<\/h3>)\s*(<ul>[\s\S]*?<\/ul>)/g, '<div class="kt">$1$2</div>');
