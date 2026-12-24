// Draws the AI adoption route map as a standalone two-page A4 document (page 1: set up once; page 2: repeat for each project)
// plus a small logo version. Outputs go to internal/marketing/route-map/. Run: node scripts/book/routemap.mjs [--pdf]
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, OUT, toPdf, toPng } from './lib.mjs';

const W = 700, H = 990;
const F = 'font-family="Arial, Helvetica, sans-serif"';
const INK = '#1d2125', MUTE = '#5d6878', PAPER = '#f1f2f4';
// Three colours far apart in lightness (dark blue, mid green, light gold) so they stay distinct in greyscale.
const COL = { adopt: '#1f5fbf', build: '#3fb68b', enable: '#f2b233' };
const onCol = (c) => (c === COL.adopt ? '#fff' : INK);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const wrap = (str, maxW, size, k = 0.5) => {
  const max = Math.floor(maxW / (size * k)), out = [];
  let line = '';
  for (const w of str.split(' ')) { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }
  return line ? [...out, line] : out;
};
const T = (x, y, str, size, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" ${F} ${o.bold ? 'font-weight="700"' : ''} text-anchor="${o.anchor || 'start'}" fill="${o.fill || INK}" ${o.ls ? `letter-spacing="${o.ls}"` : ''}>${esc(str)}</text>`;
const para = (x, y, lines, size, o = {}) => lines.map((l, i) => T(x, y + i * (size + 3), l, size, o)).join('');
const ring = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="${INK}" stroke-width="3.4"/>`;
const ess = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${INK}"/>` + T(x, y + 4, 'S', 12, { bold: true, fill: '#fff', anchor: 'middle' });
const line = (pts, color, w = 10, dash = '') => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const svgOpen = (label) => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}"><defs><marker id="arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}"/></marker></defs><rect width="${W}" height="${H}" fill="#fff"/>`;
const header = (kicker, title, sub) => T(24, 34, kicker, 10.5, { bold: true, fill: '#ff5c35', ls: 1.6 }) + T(24, 64, title, 26, { bold: true }) + T(24, 84, sub, 12.5, { fill: MUTE }) + `<line x1="24" y1="96" x2="${W - 24}" y2="96" stroke="${INK}" stroke-width="2"/>`;
const footer = (n) => T(24, H - 14, 'Analytics8 | AI adoption route map', 9.5, { fill: MUTE }) + T(W - 24, H - 14, `analytics8.co.uk    ${n} of 2`, 9.5, { fill: MUTE, anchor: 'end' });

/* ---------- Page 1: set up once ---------- */
function page1() {
  const X = 62, LX = 96, LW = 362;
  const stops = [
    ['1  Name an accountable executive', 'and set up the AI working group with a written remit (11)', 'S'],
    ['2  Scan and set rules', 'What AI is in use, with an owner for each; which laws, regulators and sector standards apply; the risk, governance and data governance already in place; an acceptable-use policy and principles (11, 10, 7, 9)', 'S'],
    ['3  Develop the AI strategy', 'Start with a one-page direction (why AI, first problems, what is out of scope), then build it into an approved strategy and roadmap as use cases and readiness results come in (5)', 'S'],
    ['4  Assess readiness', 'Eight pillars, including a check of the data and systems already in place; fix the binding constraint first (6)', 'S'],
    ['5  Prepare the people', 'Brief everyone, nominate a champion, name a change lead for each pilot; coach line managers (7, 8)', 'S'],
    ['6  Gather ideas, choose two or three pilots', 'Gather and screen ideas for the strategy; choose pilots from the shortlist; label each Adopt, Enable or Build; take a baseline, name a benefit owner (1, 5, 8, 11)', 'S'],
    ['Checkpoint 1: ready to pilot?', 'Controls in place before pilots start: go, go with conditions or not yet', 'C'],
    ['Early pilots on the fast path', 'Fast means quick experimentation, not fewer controls: a sandbox, non-production data, a time box, a named owner and stop criteria; no use that affects customers or decisions about people; the law still applies; working group review (12, 13)', ''],
  ];
  let s = svgOpen('Page 1 of the AI adoption route map: the enterprise foundations an organisation sets up once, on a single shared line, ending where the route splits into Adopt, Build and Enable.');
  s += header('SET UP ONCE', 'Enterprise foundations', 'One shared line for the whole organisation. Review it as things change; do not repeat it for each project.');
  let y = 140; const ys = [];
  stops.forEach(([, d]) => { ys.push(y); y += 18 + wrap(d, LW, 12.5).length * 16 + 14; });
  const yEnd = y - 14;
  s += line([[X, ys[0]], [X, yEnd]], INK, 11);
  stops.forEach(([t, d, e], i) => {
    const yy = ys[i];
    if (i === 5) s += `<circle cx="${X}" cy="${yy}" r="19" fill="#fff" stroke="${INK}" stroke-width="3.4"/>`; // interchange: the routes start here
    if (e === 'C') { s += `<rect x="${X - 18}" y="${yy - 16}" width="${LX + LW - X + 18}" height="40" rx="20" fill="#fff" stroke="${INK}" stroke-width="3.4"/>` + T(X + 8, yy + 1, t, 13, { bold: true }) + T(X + 8, yy + 16, d, 10.5, { fill: '#3d4246' }); return; }
    s += e ? ess(X, yy) : ring(X, yy);
    s += T(LX, yy + 5, t, 16, { bold: true }) + para(LX, yy + 23, wrap(d, LW, 12.5), 12.5, { fill: '#3d4246' });
  });
  const yj = yEnd + 4, ye = yj + 84;
  s += line([[X, yj], [X, ye]], COL.adopt, 11);
  s += line([[X, yj], [X + 28, yj + 28], [X + 336, yj + 28], [X + 336, ye]], COL.enable, 11);
  s += line([[X, yj], [X + 28, yj + 28], [X + 58, yj + 58], [X + 176, yj + 58], [X + 176, ye]], COL.build, 11);
  s += ring(X, yj);
  const chip = (x, color, a, b) => `<rect x="${x - 72}" y="${ye + 8}" width="144" height="44" rx="9" fill="${color}"/>` + T(x, ye + 27, a, 13.5, { bold: true, fill: onCol(color), anchor: 'middle' }) + T(x, ye + 43, b, 10.5, { fill: onCol(color), anchor: 'middle' });
  s += chip(X + 24, COL.adopt, 'ADOPT', 'an assistant (e.g. Copilot)');
  s += chip(X + 176, COL.build, 'BUILD', 'a solution');
  s += chip(X + 336, COL.enable, 'ENABLE', 'a feature you already own');
  s += `<path d="M${X - 30},${ye + 78} H${X + 40}" stroke="${INK}" stroke-width="2" marker-end="url(#arr)"/>` + T(X + 50, ye + 82, 'Continue on page 2: repeat for each project', 11.5, { bold: true });
  const px = 478, pw = 198, py = 134;
  let yy;
  s += `<rect x="${px}" y="${py}" width="${pw}" height="452" rx="8" fill="${PAPER}" stroke="#b4b9be" stroke-width="1"/>`;
  s += T(px + 14, py + 26, 'How to read this map', 13.5, { bold: true });
  yy = py + 54;
  const item = (icon, txt) => { const ls = wrap(txt, pw - 52, 11.5); s += icon(px + 24, yy) + para(px + 46, yy + 4, ls, 11.5); yy += Math.max(25, ls.length * 14.5 + 9); };
  item((x, y2) => ess(x, y2), 'An essential stop (Section 13): enough to start for a smaller organisation, and a first pass for a larger one.');
  item((x, y2) => ring(x, y2), 'A stop: an activity.');
  item((x, y2) => `<circle cx="${x}" cy="${y2}" r="14" fill="#fff" stroke="${INK}" stroke-width="3.2"/>` + ring(x, y2), 'An interchange: the routes start here.');
  item((x, y2) => `<rect x="${x - 14}" y="${y2 - 8}" width="28" height="16" rx="8" fill="#fff" stroke="${INK}" stroke-width="3.2"/>`, 'A gate: a go/no-go point for one project, where the evidence is checked before it moves on (page 2).');
  item((x, y2) => `<rect x="${x - 14}" y="${y2 - 8}" width="28" height="16" rx="8" fill="#fff" stroke="${INK}" stroke-width="3.2"/>`, 'A checkpoint: a go/no-go decision for the whole organisation.');
  item((x, y2) => `<rect x="${x - 14}" y="${y2 - 9}" width="28" height="18" rx="3" fill="${PAPER}" stroke="${MUTE}" stroke-width="1.6"/>`, 'A zone: a stage of the project route (page 2).');
  s += para(px + 14, yy + 6, wrap('Numbers in brackets are guide sections. Not every organisation needs every stop, and the risk level decides.', pw - 28, 11.5), 11.5, { fill: '#3d4246' });
  s += `<rect x="${px}" y="${py + 470}" width="${pw}" height="112" rx="8" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
  s += T(px + 14, py + 496, 'Pilots that stop', 13.5, { bold: true }) + para(px + 14, py + 516, wrap('Stopping or parking a pilot is a normal outcome, not a failure (13). Record why, and keep what was learned.', pw - 28, 11.5), 11.5, { fill: '#3d4246' });
  s += `<rect x="${px}" y="${py + 590}" width="${pw}" height="232" rx="8" fill="${PAPER}" stroke="#b4b9be" stroke-width="1"/>`;
  s += T(px + 14, py + 616, 'About this route', 13.5, { bold: true }) + para(px + 14, py + 636, wrap('These are the main stops, not every activity, and the order is flexible: stops can overlap and one already done can be skipped. Accountability comes first, and checkpoint 1 comes before the first pilot starts. Appendix B lists other activities, such as a risk register and an incident log. A smaller organisation uses the S stops (steps 1 to 6). Approval at each gate depends on the risk level (11).', pw - 28, 10.5, 0.5), 10.5, { fill: '#3d4246' });
  s += footer(1) + '</svg>';
  return s;
}

/* ---------- Page 2: repeat for each project ---------- */
function page2() {
  const XA = 80, XB = 285, XE = 490, CW = 172;
  const titleLines = (t, w = CW) => wrap(t, w, 12.5, 0.57);
  const colH = (c) => (c ? titleLines(c[0]).length * 15 + wrap(c[1], CW, 10.5).length * 13.5 : 0);
  const stn = (x, y, c, w = CW) => (c[2] ? ess(x, y + 6) : ring(x, y + 6)) + para(x + 18, y + 10, titleLines(c[0], w), 12.5, { bold: true }) + (c[1] ? para(x + 18, y + 10 + titleLines(c[0], w).length * 15, wrap(c[1], w, 10.5), 10.5, { fill: '#3d4246' }) : '');
  const gate = (y, name, detail) => `<rect x="20" y="${y - 19}" width="${W - 40}" height="38" rx="19" fill="#fff" stroke="${INK}" stroke-width="3.4"/>` + T(W / 2, y - 2, name, 12.5, { bold: true, anchor: 'middle' }) + T(W / 2, y + 12, detail, 10.5, { anchor: 'middle', fill: '#3d4246' });
  const side = (top, bot, a, b) => { const c = (top + bot) / 2; return `<g transform="rotate(-90 13 ${c})">` + T(13, c, a, 10.5, { bold: true, anchor: 'middle', ls: 1 }) + '</g>' + (b ? `<g transform="rotate(-90 26 ${c})">` + T(26, c, b, 9.5, { anchor: 'middle', fill: MUTE }) + '</g>' : ''); };
  let s = svgOpen('Page 2 of the AI adoption route map: the project lifecycle, repeated for each project, with three routes (Adopt, Build, Enable) through Discovery, Alpha, Beta, Live and Retirement and three gates.');
  s += header('STEP 7: REPEAT FOR EACH PROJECT', 'Delivery routes', 'Pick the route that fits the AI you are bringing in. Section 12 covers every stop unless a number says otherwise.');
  const bands = [];
  const yD = 108, yInit = yD + 22;
  const initD = wrap('Accountable owner and change lead; risk classification; impact assessment and DPIA where needed; inventory entry; supplier checks', 380, 10.5);
  const ySplit = yInit + 12 + 15 + initD.length * 13.5 + 6, yG1 = ySplit + 48;
  bands.push([yD - 4, yG1 - 20, '#fff', 'DISCOVERY', 'initiate and plan']);
  let cy = yG1 + 20;
  const chipY = cy - 2; cy += 32;
  const rowsOf = (list) => list.map((r) => { const h = Math.max(...r.map(colH)) + 12; const o = { y: cy, r }; cy += h; return o; });
  const draw = (rws) => rws.map(({ y, r }) => r.map((c, i) => (c ? stn([XA, XB, XE][i], y, c) : '')).join('')).join('');
  const alpha = rowsOf([
    [['Assess the supplier', 'Data use, retention, security, notice of model changes, exit terms'], ['Requirements and data', 'Fairness, security, oversight; threat model; data preparation'], ["Check the supplier's terms", 'and settings; where data goes (10, 12)']],
    [['Configure access and defaults', 'Permissions, connectors and agent features; switch off the rest'], ['Build and evaluate', 'Simplest approach that works; eval set from real work; pass marks first'], ['Controls for its risk level', 'Low, medium or high (11)']],
    [['Test on real tasks', 'With real permissions'], ['Independent testing', 'and model review; model card'], null],
  ]);
  const yG2 = cy + 14;
  bands.push([yG1 + 20, yG2 - 20, PAPER, 'ALPHA', 'design, develop and train']);
  cy = yG2 + 26;
  const beta = rowsOf([
    [['Pilot with a small group', 'Measure use and outcomes'], ['Pre-live assurance', 'Security testing; red team for higher-risk systems'], ['Low risk: switch it on', 'Under normal change management']],
    [['Roll out in waves', 'With training and line manager support'], ['Go/no-go decision', 'Against the agreed criteria; user guidance; the evidence pack'], ['High risk: take the full gates', 'The same evidence as a build']],
  ]);
  const yG3 = cy + 14;
  bands.push([yG2 + 20, yG3 - 20, '#fff', 'BETA', 'deploy']);
  const yM = yG3 + 46, yOp = yM + 20;
  const opD = wrap('Drift, bias and accuracy; incidents; log of human overrides; a switch-off; re-run evals when anything changes; review at each renewal', 380, 10.5);
  const revD = 'Some months on, check that work has changed and the baseline has moved; then scale, adapt or retire (12, 13). Checkpoint 2: ready to scale?';
  const yRev = yOp + 18 + opD.length * 13.5 + 16, yQ = yRev + 18 + wrap(revD, 380, 10.5).length * 13.5 + 6, yDe = yQ + 42, yEnd = yDe + 44;
  bands.push([yG3 + 20, yDe - 14, PAPER, 'LIVE', 'operate and monitor']);
  bands.push([yDe - 14, yEnd + 36, '#fff', 'RETIREMENT', 'decommission']);
  bands.forEach(([a, b, f]) => { s += `<rect x="0" y="${a}" width="${W}" height="${b - a}" fill="${f}" stroke="#b4b9be" stroke-width="1"/>`; });
  s += line([[XB, yD + 4], [XB, ySplit]], INK, 10);
  s += line([[XB, ySplit], [XA, ySplit + 36], [XA, yG3]], COL.adopt, 10) + line([[XB, ySplit], [XB, yG3]], COL.build, 10) + line([[XB, ySplit], [XE, ySplit + 36], [XE, yG3]], COL.enable, 10);
  s += line([[XA, yG3], [XA, yG3 + 12], [XB, yM]], COL.adopt, 10) + line([[XE, yG3], [XE, yG3 + 12], [XB, yM]], COL.enable, 10) + line([[XB, yG3], [XB, yEnd]], INK, 10);
  bands.forEach(([a, b, , t1, t2]) => { s += side(a, b, t1, t2); });
  s += stn(XB, yInit - 6, ['Initiate and plan', '', true], 380) + para(XB + 18, yInit + 25, initD, 10.5, { fill: '#3d4246' });
  s += draw(alpha) + draw(beta);
  s += gate(yG1, 'Gate 1', 'Impact assessment and risk log') + gate(yG2, 'Gate 2', 'Validation report, security assessment and model card') + gate(yG3, 'Gate 3: pilot to production', 'Go/no-go report and evidence pack; bought AI: supplier assessment, configuration record, pilot results');
  s += ess(48, yG3);
  const rh = (x, a, b, c) => `<rect x="${x}" y="${chipY}" width="${CW + 4}" height="26" rx="13" fill="${c}"/>` + T(x + 14, chipY + 17.5, a, 12.5, { bold: true, fill: onCol(c) }) + T(x + 18 + a.length * 9.4, chipY + 17.5, b, 10.5, { fill: onCol(c) });
  s += rh(XA - 6, 'ADOPT', 'an assistant', COL.adopt) + rh(XB - 6, 'BUILD', 'a solution', COL.build) + rh(XE - 6, 'ENABLE', 'a feature you own', COL.enable);
  s += stn(XB, yOp - 6, ['Operate and monitor', '', true], 380) + para(XB + 18, yOp + 25, opD, 10.5, { fill: '#3d4246' });
  s += stn(XB, yRev - 6, ['Review adoption and benefit', revD], 380);
  s += stn(XB, yQ - 6, ['Step 8, checkpoint 3: quarterly portfolio review', 'Continue, change or stop. Monitoring and assurance reports (13)'], 380);
  s += stn(XB, yDe - 6, ['Decommission', 'Retirement plan; data deletion; inventory updated; lessons fed back; closure record'], 380);
  s += `<rect x="${XB - 22}" y="${yEnd}" width="44" height="7" rx="3" fill="${INK}"/>`;
  s += para(XB + 36, yEnd + 6, wrap('Lessons, incidents and measured value feed back to the enterprise foundations (13)', 340, 10.5, 0.55), 10.5, { bold: true });
  console.log('page 2 content ends at', yEnd + 40, 'of', H - 30);
  s += footer(2) + '</svg>';
  return s;
}

const dir = resolve(OUT, 'route-map');
mkdirSync(dir, { recursive: true });
const p1 = page1(), p2 = page2();
writeFileSync(resolve(dir, 'route-map-1.svg'), p1);
writeFileSync(resolve(dir, 'route-map-2.svg'), p2);
// Handbook copies: the stops cite the practical guide's section numbers, so swap them for the Handbook's chapter numbers.
const CH = { 1: '1', 5: '5', 6: '8', 7: '10', 8: '11', 9: '15', 10: '16', 11: '17', 12: '21-26', 13: '13' };
// Each chapter number links to its chapter in the Handbook PDF (a range links at both ends).
const chLink = (v) => v.split('-').map((n) => `<a href="#c${n}">${n}</a>`).join('-');
const forHandbook = (svg) => svg
  .replace(/\((\d+(?:, \d+)*)\)/g, (_, l) => `(Ch ${l.split(', ').map((n) => CH[n]).map(chLink).join(', ')})`)
  .replace('Section 13)', 'Chapter 30)').replace('are guide sections', 'are Handbook chapters').replace('Numbers in brackets are guide<', 'Numbers in brackets are Handbook<').replace('>sections. Not every<', '>chapters. Not every<').replace('Section 12 covers every stop', 'Chapters 21 to 26 cover every stop');
writeFileSync(resolve(dir, 'route-map-handbook-1.svg'), forHandbook(p1));
writeFileSync(resolve(dir, 'route-map-handbook-2.svg'), forHandbook(p2));
const html = `<!doctype html><meta charset="utf-8"><style>@page{size:210mm 297mm;margin:0}html,body{margin:0}.pg{width:210mm;height:297mm;break-after:page;overflow:hidden}.pg svg{width:210mm;height:297mm;display:block}</style><div class="pg">${p1}</div><div class="pg">${p2}</div>`;
writeFileSync(resolve(dir, 'route-map.html'), html);
console.log('written svg pages and html');
if (process.argv.includes('--pdf')) { toPdf(resolve(dir, 'route-map.html'), resolve(OUT, 'AI-Adoption-Route-Map.pdf')); console.log('pdf'); }
