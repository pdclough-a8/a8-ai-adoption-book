// A small route-map logo: one shared line for the foundations, then Adopt, Build and Enable routes through two gates.
// Writes internal/marketing/route-map/route-map-logo.svg. Run: node scripts/book/routelogo.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { OUT } from './lib.mjs';

const W = 640, H = 250, F = 'font-family="Arial, Helvetica, sans-serif"';
const INK = '#1d2125', MUTE = '#5d6878', C = { adopt: '#1f5fbf', build: '#3fb68b', enable: '#f2b233' };
const line = (pts, color, w = 8) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
const chip = (x, y, w, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${c}"/><text x="${x + w / 2}" y="${y + 14}" font-size="11" font-weight="700" ${F} fill="${c === C.adopt ? '#fff' : INK}" text-anchor="middle">${t}</text>`;
const cap = (x, y, t, a = 'start') => `<text x="${x}" y="${y}" font-size="9.5" font-weight="700" letter-spacing="1.4" ${F} fill="${MUTE}" text-anchor="${a}">${t}</text>`;

const yA = 72, yB = 122, yE = 172, xJ = 214, xEnd = 566;
let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI Adoption route map logo: a shared line of foundations that splits into three routes, Adopt, Build and Enable, passing through two gates."><rect width="${W}" height="${H}" fill="#fff"/>`;
s += `<text x="30" y="30" font-size="19" font-weight="700" ${F} fill="${INK}">AI Adoption: the route map</text>`;
s += line([[30, yB], [xJ, yB]], INK);
s += line([[xJ, yB], [xJ + 36, yA], [xEnd - 30, yA], [xEnd, yB]], C.adopt) + line([[xJ, yB], [xEnd, yB]], C.build) + line([[xJ, yB], [xJ + 36, yE], [xEnd - 30, yE], [xEnd, yB]], C.enable);
[52, 96, 140, 184].forEach((x) => { s += dot(x, yB); });
s += `<circle cx="${xJ}" cy="${yB}" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
[330, 446].forEach((x) => { s += `<rect x="${x - 8}" y="${yA - 26}" width="16" height="${yE - yA + 52}" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/>`; });
[[286, [yA, yB]], [388, [yA, yB, yE]], [506, [yA, yB, yE]]].forEach(([x, ys]) => ys.forEach((y) => { s += dot(x, y); }));
s += `<rect x="${xEnd + 8}" y="${yB - 22}" width="7" height="44" rx="3" fill="${INK}"/>`;
s += chip(xJ + 40, yA - 32, 56, C.adopt, 'ADOPT') + chip(xJ + 40, yB - 32, 56, C.build, 'BUILD') + chip(xJ + 40, yE + 12, 62, C.enable, 'ENABLE');
s += cap(30, 160, 'SET UP ONCE') + cap(xJ + 40, 228, 'REPEAT FOR EACH PROJECT');
s += `<text x="${W - 30}" y="228" font-size="10.5" ${F} fill="${MUTE}" text-anchor="end">analytics8.co.uk</text></svg>`;
const dir = resolve(OUT, 'route-map');
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, 'route-map-logo.svg'), s);
console.log('written');
