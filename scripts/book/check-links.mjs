// Checks every external URL in content/ and reports the HTTP status. Usage: node scripts/book/check-links.mjs urls.txt out.json
import { readFileSync, writeFileSync } from 'node:fs';
const urls = readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean);
const res = [];
const ua = { 'user-agent': 'Mozilla/5.0 (link check)', accept: 'text/html,*/*' };
async function one(u) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, headers: ua, redirect: 'follow', signal: AbortSignal.timeout(25000) });
      if (r.ok || method === 'GET') return { u, status: r.status, final: r.url !== u ? r.url : undefined };
    } catch (e) { if (method === 'GET') return { u, status: 0, err: String(e.cause?.code || e.message) }; }
  }
}
const q = [...urls];
await Promise.all(Array.from({ length: 12 }, async () => { while (q.length) res.push(await one(q.shift())); }));
writeFileSync(process.argv[3], JSON.stringify(res.sort((a, b) => a.u.localeCompare(b.u)), null, 1));
console.log('checked', res.length, 'bad', res.filter((r) => r.status !== 200).length);
