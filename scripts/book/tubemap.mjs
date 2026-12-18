// Draws the AI adoption framework as a tube map (five lines, three zones, three gates) to public/images/ai-adoption-tube-map.svg.
// Run: node scripts/book/tubemap.mjs
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from './lib.mjs';

const W = 740, H = 722, SCALE = 2;
const F = 'font-family="Arial, Helvetica, sans-serif"';
const INK = '#1d2125', MUTE = '#5d6878';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, lines, size, extra = '', anchor = 'middle') => lines.map((l, i) => `<text x="${x}" y="${y + i * (size + 2)}" font-size="${size}" ${F} text-anchor="${anchor}" ${extra}>${esc(l)}</text>`).join('');

const ZONES = [['Zone 1: Foundations', 'typically 0 to 6 months'], ['Zone 2: Scale', 'typically 6 to 18 months'], ['Zone 3: Embed', 'typically 18 to 36 months']];
const GATES = ['Ready to pilot', 'Ready to scale', 'Continue, change or stop'];
const ZX = 118, ZW = 190; // the first zone starts at x=118 and each zone is 190 wide
const gateX = (i) => ZX + ZW * (i + 1);
const stationX = (z, k) => ZX + ZW * z + (k ? 158 : 32);

const LINES = [
  { name: ['Direction and', 'use cases'], secs: 'Sections 5, 12, 13', color: '#0a4fb0', st: [[['AI vision and scope'], ['Gather and screen', 'use cases']], [['Choose a first wave'], ['Plan the path to', 'production']], [['Refresh the portfolio'], ['Scale, change', 'or retire']]] },
  { name: ['Readiness and', 'foundations'], secs: 'Sections 6, 11, 12', color: '#00857a', st: [[['Baseline readiness'], ['Start an AI inventory']], [['Fix the pillar that', 'holds the rest back'], ['Shared tools for', 'evaluation']], [['Re-assess every', '6 to 12 months'], ['Extend the platform']]] },
  { name: ['People and', 'change'], secs: 'Sections 7, 8', color: '#7b3fa0', st: [[['Acceptable-use policy'], ['Literacy for all staff']], [['Role-based training', 'and champions'], ['A change lead for', 'each project']], [['Skills in role profiles'], ['Measure sustained use']]] },
  { name: ['Responsible AI', 'and security'], secs: 'Sections 9 to 12', color: '#c8102e', st: [[['Accountable executive', 'and committee'], ['Principles and', 'risk tiers']], [['Risk-tiered checks', 'in delivery'], ['Security testing', 'before release']], [['Internal audit', 'where needed'], ['Evidence for', 'regulatory dates']]] },
  { name: ['Delivery and', 'evidence'], secs: 'Sections 12, 13', color: '#1d2125', st: [[['First pilots'], ['Success measures', 'and baselines']], [['Evals at each stage'], ['Hand over to the', 'run team']], [['Quarterly portfolio', 'review'], ['Cost per outcome']]] },
];
const TY = (n) => 140 + n * 100;

let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The AI adoption framework drawn as a tube map. Five lines (Direction and use cases, Readiness and foundations, People and change, Responsible AI and security, Delivery and evidence) run through three zones (Foundations, Scale, Embed). Each station is an activity, and a gate sits between the zones.">`;
s += `<defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}"/></marker></defs>`;
s += `<rect width="${W}" height="${H}" fill="#fff"/>`;
s += `<rect x="${ZX + ZW}" y="96" width="${ZW}" height="506" fill="#f1f2f4" stroke="#b4b9be" stroke-width="1"/>`; // Zone 2 shading, like a fare zone
ZONES.forEach(([t, sub], z) => {
  const x = ZX + ZW * z + 4;
  s += `<rect x="${x}" y="8" width="${ZW - 8}" height="50" fill="#3a3f45"/>` + text(x + (ZW - 8) / 2, 30, [t], 13, 'font-weight="700" fill="#fff"') + text(x + (ZW - 8) / 2, 47, [sub], 10.5, 'fill="#dfe3ea"');
});
LINES.forEach((L, n) => { s += `<line x1="${ZX + 6}" y1="${TY(n)}" x2="${gateX(2)}" y2="${TY(n)}" stroke="${L.color}" stroke-width="9" stroke-linecap="round"/>`; });
// Each gate is one tall interchange across all five lines.
GATES.forEach((g, i) => {
  const x = gateX(i);
  s += `<rect x="${x - 7}" y="104" width="14" height="${TY(4) - 104 + 36}" rx="7" fill="#fff" stroke="${INK}" stroke-width="3.2"/>`;
  const w = Math.max(96, g.length * 6.6 + 16), px = Math.min(x - w / 2, W - 4 - w);
  s += `<rect x="${px}" y="64" width="${w}" height="24" rx="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + text(px + w / 2, 80, [g], 11, `font-weight="700" fill="${INK}"`);
});
LINES.forEach((L, n) => {
  L.st.forEach((pair, z) => pair.forEach((lab, k) => {
    const x = stationX(z, k), y = TY(n);
    s += `<circle cx="${x}" cy="${y}" r="7.5" fill="#fff" stroke="${INK}" stroke-width="3.2"/>`;
    const ly = k ? y + 24 : y - 14 - (lab.length - 1) * 13.5;
    s += text(k ? x + 9 : x - 9, ly, lab, 11.5, `fill="${INK}"`, k ? 'end' : 'start'); // keep labels inside their zone, clear of the gates
  }));
  s += `<rect x="4" y="${TY(n) - 19}" width="108" height="38" rx="8" fill="${L.color}"/>` + text(58, TY(n) - 3, L.name, 11.5, 'font-weight="700" fill="#fff"');
  s += text(58, TY(n) + 33, [L.secs], 10, `fill="${MUTE}"`);
});
const ly = 636;
s += `<path d="M${gateX(2)},${TY(4) + 52} V${ly} H${ZX + 6}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#arr)"/>`;
s += `<rect x="140" y="${ly - 9}" width="456" height="18" fill="#fff"/>` + text(368, ly + 4, ['Repeat: re-assess readiness every 6 to 12 months and review the strategy at least annually'], 11, `fill="${INK}"`);
const KY = 678;
s += `<line x1="8" y1="${KY - 16}" x2="${W - 8}" y2="${KY - 16}" stroke="#dfe3ea"/>`;
s += `<line x1="12" y1="${KY}" x2="40" y2="${KY}" stroke="${MUTE}" stroke-width="7" stroke-linecap="round"/><text x="46" y="${KY + 4}" font-size="10.5" ${F} fill="${INK}">Line: a theme of work</text>`;
s += `<circle cx="196" cy="${KY}" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="208" y="${KY + 4}" font-size="10.5" ${F} fill="${INK}">Station: an activity</text>`;
s += `<rect x="330" y="${KY - 10}" width="16" height="20" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="352" y="${KY + 4}" font-size="10.5" ${F} fill="${INK}">Gate: evidence is checked before the next zone</text>`;
s += `<text x="8" y="${KY + 28}" font-size="10.5" ${F} fill="${MUTE}">Join where you are and get off where you need to: a smaller organisation may stop after Gate 1 for now. The order and timing differ between organisations.</text>`;
s += `</svg>`;
writeFileSync(resolve(ROOT, 'public/images/ai-adoption-tube-map.svg'), s);
console.log('written', s.length, 'bytes');
