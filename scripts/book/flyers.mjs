// Builds two A4 marketing flyer options for the book. Run build.mjs first (it makes cover-dark.png).
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { IMG, OUT, BRAND, toPdf } from './lib.mjs';
import { frameworkSvg } from './diagrams.mjs';

const meta = JSON.parse(readFileSync(resolve(OUT, '_work', 'meta.json'), 'utf8'));
const pages = meta.pages;
const cover = pathToFileURL(resolve(OUT, '_work', 'cover-dark.png')).href;
const stats = [[pages, 'pages'], [meta.chapters, 'chapters'], ['12', 'starter templates'], ['5', 'maturity levels']];
const parts = [
  ['1', 'The big picture', 'What AI adoption involves and what the evidence says works.'],
  ['2', 'Build the capability', 'Strategy, readiness, literacy, and adoption and change.'],
  ['3', 'Make it responsible', 'Ethics, compliance, governance and the law that frames them.'],
  ['4', 'Deliver trustworthy AI', 'A project lifecycle with checkpoints, for AI you build or buy.'],
  ['5', 'The hands-on toolkit', 'Templates, a one-page governance model and a small-organisation starter kit.'],
];
const standards = ['ISO/IEC 42001', 'NIST AI RMF', 'EU AI Act', 'UK GDPR', 'ICO AI toolkit'];
const statHtml = stats.map(([a, b]) => `<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
const chips = standards.map((s) => `<span class="chip">${s}</span>`).join('');

const css = `${BRAND}@page{size:A4;margin:0}
body{width:210mm;height:297mm;position:relative;overflow:hidden;font-size:10pt;line-height:1.45}
.logo{height:11mm}
h1{margin:0;font-weight:800;letter-spacing:-.02em}
.stat{text-align:center}.stat b{display:block;font-size:24pt;font-weight:800}.stat span{font-size:8.5pt}
.chip{display:inline-block;border:1pt solid #1d2125;padding:1.2mm 3mm;margin:0 1.5mm 1.5mm 0;font-size:8.5pt;font-weight:700}
.cta{display:inline-block;background:#ff5c35;color:#0b0b0b;font-weight:800;padding:3mm 6mm;font-size:12pt}`;

// Option A: dark hero, book cover, contents list, dark footer
const A = `<!doctype html><meta charset="utf-8"><title>Flyer A</title><style>${css}
.hero{background:#1d2125;color:#fff;height:120mm;padding:14mm 18mm;position:relative}
.hero h1{font-size:40pt;line-height:1;margin-top:14mm;width:105mm}
.hero h1::after{content:"";display:block;width:30mm;height:2.5mm;background:#ff5c35;margin-top:6mm}
.hero p{width:100mm;color:#c9cdd1;font-size:11.5pt;margin:6mm 0 0}
.book{position:absolute;right:16mm;top:14mm;width:62mm;box-shadow:0 6mm 10mm rgba(0,0,0,.55);transform:rotate(3deg)}
.stats{display:flex;background:#ff5c35;color:#0b0b0b;padding:5mm 18mm;justify-content:space-between}
.body{padding:6mm 18mm 0}
.body h2{font-size:15pt;margin:0 0 4mm}
.row{display:flex;gap:4mm;padding:.9mm 0;border-top:.5pt solid #dfe3ea}
.row .n{width:7mm;font-weight:800;color:#ff5c35;font-size:12pt}
.row b{font-size:10.5pt}.row div{flex:1}
.two{display:flex;gap:10mm;margin-top:4mm}.two>div{flex:1}
.two h3{margin:0 0 2mm;font-size:11pt;border-bottom:2pt solid #ff5c35;display:inline-block;padding-bottom:1mm}
.two p{margin:1mm 0;font-size:9.5pt}
.foot{position:absolute;left:0;right:0;bottom:0;background:#1d2125;color:#fff;padding:6mm 18mm;display:flex;justify-content:space-between;align-items:center}
.foot .t{font-size:12.5pt;font-weight:800;width:125mm}
</style>
<div class="hero"><img class="logo" src="${IMG('logo-analytics8-white.png')}">
<h1>Put AI to work. Responsibly.</h1>
<p>AI Adoption and Delivery: the handbook. A practical framework, grounded in the standards, with templates you can start from.</p>
<img class="book" src="${cover}"></div>
<div class="stats">${statHtml}</div>
<div class="body"><h2>What is inside</h2>
${parts.map(([n, t, d]) => `<div class="row"><span class="n">${n}</span><div><b>${t}</b><br>${d}</div></div>`).join('')}
<div class="two"><div><h3>Who it is for</h3><p>Leaders setting direction for AI</p><p>Data, AI and technology teams</p><p>Risk, legal and compliance owners</p><p>Smaller organisations starting out</p></div>
<div><h3>Grounded in</h3><div style="margin-top:2mm">${chips}</div></div></div></div>
<div class="foot"><div class="t">Get the guide and talk to the team behind it.</div><span class="cta">analytics8.co.uk</span></div>`;

// Option B: light, framework diagram led
const B = `<!doctype html><meta charset="utf-8"><title>Flyer B</title><style>${css}
.band{position:absolute;left:0;top:0;bottom:0;width:12mm;background:#ff5c35}
.main{position:absolute;left:26mm;right:16mm;top:16mm}
h1{font-size:46pt;line-height:.98;margin-top:14mm}
.sub{font-size:17pt;font-weight:700;color:#3d4246;margin:3mm 0 5mm}
.lead{font-size:11.5pt;color:#3d4246;width:150mm}
.fig{display:flex;gap:8mm;margin-top:8mm;align-items:flex-start}
.fig .d{width:95mm}.fig .d svg{width:100%}
.fig ul{margin:0;padding:0;list-style:none;flex:1}
.fig li{border-top:2pt solid #ff5c35;padding:2mm 0 3mm;font-size:10pt}.fig li b{display:block;font-size:11pt}
.sx{display:flex;gap:8mm;margin-top:8mm;border-top:.5pt solid #1d2125;padding-top:5mm;justify-content:space-between}
.bot{position:absolute;left:26mm;right:16mm;bottom:14mm;display:flex;justify-content:space-between;align-items:flex-end}
</style><div class="band"></div>
<div class="main"><img class="logo" src="${IMG('logo-analytics8-print.png')}">
<h1>AI Adoption</h1><div class="sub">The handbook</div>
<p class="lead">A practical framework for adopting AI responsibly. Strategy, readiness, people, governance and delivery in one ${pages}-page guide, with templates and checklists that prompt the right conversations.</p>
<div class="fig"><div class="d">${frameworkSvg('')}</div>
<ul><li><b>Build the capability</b>Strategy, readiness, literacy, and adoption and change.</li>
<li><b>Make it responsible</b>Ethics, compliance and governance working together.</li>
<li><b>Deliver trustworthy AI</b>Your existing project lifecycle, augmented for AI.</li>
<li><b>Start doing</b>12 starter templates, a one-page governance model, a small-organisation starter kit.</li></ul></div>
<div class="sx">${statHtml}</div></div>
<div class="bot"><div>${chips}</div><span class="cta">analytics8.co.uk</span></div>`;

for (const [name, html] of [['A', A], ['B', B]]) {
  const f = resolve(OUT, '_work', `flyer-${name}.html`);
  writeFileSync(f, html);
  toPdf(f, resolve(OUT, `Flyer-option-${name}.pdf`));
}
console.log('flyers done');
