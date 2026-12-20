// A linktár (src/data/linktar.json) és a docs/**/*.mdx külső linkjeinek ellenőrzése.
// Futtatás: npm run linkcheck   (Node 18+, internetkapcsolat kell)
// Kilépési kód: 1, ha van biztosan nem működő link (404, 410, DNS-hiba).
import { readFileSync, readdirSync, statSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';

const linktar = JSON.parse(readFileSync('src/data/linktar.json', 'utf8'));
const urls = new Map();
const add = (url, hol) => { if (!urls.has(url)) urls.set(url, new Set()); urls.get(url).add(hol); };

for (const k of linktar.kategoriak) for (const l of k.linkek) add(l.url, `linktár: ${l.cim}`);
for (const h of linktar.hirek) add(h.url, `hír: ${h.cim}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.mdx') || p.endsWith('.md') ? [p] : [];
});
for (const f of walk('docs')) {
  for (const m of readFileSync(f, 'utf8').matchAll(/https?:\/\/[^\s)"'<>\]]+/g)) add(m[0].replace(/[.,;:]+$/, ''), f);
}

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 mi-labor-linkcheck';

async function check(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA, Accept: 'text/html,*/*' }, signal: AbortSignal.timeout(20000) });
      if (res.ok) return { ok: true, status: res.status, vegso: res.url };
      if (method === 'GET' || ![403, 405, 400, 429, 501].includes(res.status)) return { ok: false, status: res.status, vegso: res.url };
    } catch (e) {
      if (method === 'GET') return { ok: false, status: e.cause?.code || e.name };
    }
  }
}

const hibak = [];
const gyanus = [];
const lista = [...urls.keys()];
const eredmenyek = [];
for (let i = 0; i < lista.length; i += 6) {
  eredmenyek.push(...await Promise.all(lista.slice(i, i + 6).map(async (u) => ({ u, ...(await check(u)) }))));
}
for (const r of eredmenyek) {
  const sor = `${r.status}  ${r.u}  (${[...urls.get(r.u)].join('; ')})`;
  if (r.ok) {
    const at = r.vegso && new URL(r.vegso).host !== new URL(r.u).host ? `  → átirányít: ${r.vegso}` : '';
    console.log(`OK   ${r.status}  ${r.u}${at}`);
    if (at) gyanus.push(`átirányít  ${r.u} → ${r.vegso}`);
  } else if ([404, 410, 'ENOTFOUND', 'ERR_NAME_NOT_RESOLVED'].includes(r.status)) {
    console.log(`HIBA ${sor}`); hibak.push(sor);
  } else {
    console.log(`??   ${sor}`); gyanus.push(sor);
  }
}

const osszegzes = [
  `## Linkellenőrzés (${new Date().toISOString().slice(0, 10)})`,
  `${lista.length} link, ${hibak.length} nem működik, ${gyanus.length} kézzel nézendő.`,
  ...(hibak.length ? ['', '### ❌ Nem működik', ...hibak.map((h) => `- ${h}`)] : []),
  ...(gyanus.length ? ['', '### ⚠️ Kézzel nézd meg (tiltja a robotot, lassú, vagy máshová irányít)', ...gyanus.map((h) => `- ${h}`)] : []),
].join('\n');
console.log(`\n${osszegzes}`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${osszegzes}\n`);
process.exit(hibak.length ? 1 : 0);
