import { ELOTAG } from './tarolo';

const CIMEK = {
  0: 'Itt kezdj! és Bevezető',
  m1: 'M1 – Hogyan tanul a gép?',
  m2: 'M2 – Promptműhely',
  m3: 'M3 – Hazugságvadászat',
  m4: 'M4 – Képgenerálás és deepfake',
  m5: 'M5 – MI mint tanulótárs',
  m6: 'M6 – Torzítás, etika, adatvédelem',
  m7: 'M7 – MI és programozás',
  m8: 'M8 – MI-ügynökök és az MI megtévesztése',
  m9: 'M9 – Hang, kép, videó és a környezet',
  m10: 'M10 – Záróprojekt',
};

export const modulNev = (m) => CIMEK[m] || m.toUpperCase();

const olvas = (k, alap) => {
  try { return JSON.parse(window.localStorage.getItem(ELOTAG + k)) ?? alap; } catch (e) { return alap; }
};

/** Melyik részhez tartozik a kulcs, és milyen sorrendben jöjjön. */
function hely(kulcs) {
  const [elso, mezo] = kulcs.split(':');
  if (elso === '0') return mezo.startsWith('bev') ? { feladat: 'Bevezető', rend: 5 } : { feladat: 'Itt kezdj!', rend: 0 };
  const f = elso.match(/^m(\d+)-(\d+)$/);
  if (f) return { feladat: `M${f[1]}.${f[2]} feladat`, rend: 100 + Number(f[2]) };
  if (mezo.startsWith('onert')) return { feladat: 'Kurzuszáró önértékelés', rend: 900 };
  if (mezo === 'kviz') return { feladat: 'Kilépőjegy', rend: 900 };
  if (/^(naplo|kesz)/.test(mezo)) return { feladat: 'Napló', rend: 950 };
  return { feladat: 'Tananyag', rend: 10 };
}

function megjelenit(v, meta) {
  if (typeof v !== 'object' || v === null) return { szoveg: String(v), tabla: null };
  if (meta && meta.tipus === 'tabla') {
    const sorok = [];
    for (let r = 0; r < meta.n; r++) {
      const sor = meta.oszlopok.map((_, c) => (meta.elotoltes[r] && meta.elotoltes[r][c]) || v[`${r}-${c}`] || '');
      const kitoltott = meta.oszlopok.some((_, c) => !(meta.elotoltes[r] && meta.elotoltes[r][c]) && v[`${r}-${c}`]);
      if (kitoltott) sorok.push(sor);
    }
    if (!sorok.length) return null;
    const fej = meta.oszlopok.map((o, i) => o || (i === 0 ? '' : `${i + 1}. oszlop`));
    const szoveg = sorok.map((s) => s.map((x, i) => (!String(x).trim() ? '' : fej[i] ? `${fej[i]}: ${x}` : x)).filter((x) => x).join(' | ')).join('\n');
    return { szoveg, tabla: { fej, sorok } };
  }
  if (meta && meta.tipus === 'kartya') {
    const sorok = Object.entries(v).map(([i, j]) => [meta.kartyak[i], meta.oszlopok[j]]);
    if (!sorok.length) return null;
    return { szoveg: sorok.map(([k, o]) => `${k} → ${o}`).join('\n'), tabla: { fej: ['Kártya', 'Ide soroltam'], sorok } };
  }
  if (meta && meta.tipus === 'pipa') {
    const kesz = meta.elemek.filter((_, i) => v[i]);
    if (!kesz.length) return null;
    return { szoveg: `${kesz.length}/${meta.elemek.length} kész:\n` + kesz.map((e) => `✔ ${e}`).join('\n'), tabla: null };
  }
  const ertekek = Object.values(v).filter((x) => x !== '' && x !== false);
  if (!ertekek.length) return null;
  return { szoveg: Object.entries(v).filter(([, x]) => x !== '' && x !== false).map(([k, x]) => `${k}: ${x}`).join('\n'), tabla: null };
}

/** Egy modul (pl. 'm3', vagy '0' az Itt kezdj!-hez) összes kitöltött válasza, oldal szerinti sorrendben. */
export function gyujt(modul) {
  if (typeof window === 'undefined') return [];
  const cimkek = olvas('_cimkek', {});
  const szerk = olvas('_szerk', {});
  const sorrend = Object.keys(cimkek);
  const minta = new RegExp(`^${modul}[:-]`);
  const lista = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k.startsWith(ELOTAG)) continue;
    const kulcs = k.slice(ELOTAG.length);
    if (kulcs.startsWith('_') || !minta.test(kulcs)) continue;
    const v = olvas(kulcs, '');
    if (v === '' || v === null) continue;
    const m = megjelenit(v, szerk[kulcs]);
    if (!m || !m.szoveg.trim()) continue;
    let cim = cimkek[kulcs] || kulcs;
    if (/:nyil\d$/.test(kulcs)) cim = `MI-nyilatkozat – ${cim}`;
    const { feladat, rend } = hely(kulcs);
    const idx = sorrend.indexOf(kulcs);
    lista.push({ kulcs, feladat, rend, idx: idx < 0 ? 1e6 : idx, cim, ...m });
  }
  lista.sort((a, b) => a.rend - b.rend || a.idx - b.idx || a.kulcs.localeCompare(b.kulcs, 'hu', { numeric: true }));
  return lista;
}

const datum = () => new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' });

export function szovegge(cim, nev, lista) {
  let ki = `${cim}\n${nev ? `Név: ${nev}\n` : ''}Dátum: ${datum()}\n\n`;
  let elozo = '';
  lista.forEach((s) => {
    if (s.feladat !== elozo) { ki += `\n=== ${s.feladat} ===\n`; elozo = s.feladat; }
    ki += `\n${s.cim}\n${s.szoveg}\n`;
  });
  return ki;
}

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Tiszta, nyomtatható ablak a válaszokkal; a böngésző nyomtatási ablakában PDF-be menthető. */
export function pdfAblak(cim, nev, lista) {
  const w = window.open('', '_blank');
  if (!w) { window.alert('A böngésző letiltotta a felugró ablakot. Engedélyezd ennél az oldalnál, és próbáld újra.'); return; }
  let torzs = '';
  let elozo = '';
  lista.forEach((s) => {
    if (s.feladat !== elozo) { torzs += `<h2>${esc(s.feladat)}</h2>`; elozo = s.feladat; }
    const tartalom = s.tabla
      ? `<table><thead><tr>${s.tabla.fej.map((f) => `<th>${esc(f)}</th>`).join('')}</tr></thead><tbody>${s.tabla.sorok.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      : `<div class="v">${esc(s.szoveg)}</div>`;
    torzs += `<div class="e"><div class="k">${esc(s.cim)}</div>${tartalom}</div>`;
  });
  if (!lista.length) torzs = '<p>Ebben a részben még nincs kitöltött válasz ezen a gépen.</p>';
  w.document.write(`<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><title>${esc(cim)}${nev ? ' – ' + esc(nev) : ''}</title>
<style>
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-width:760px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.45}
header{border-bottom:3px solid #2563eb;padding-bottom:.6rem;margin-bottom:1rem}
h1{font-size:1.5rem;margin:0 0 .3rem}
.meta{color:#475569}
h2{font-size:1.15rem;margin:1.4rem 0 .5rem;color:#1d4ed8;border-bottom:1px solid #cbd5e1;padding-bottom:.2rem}
.e{margin:0 0 .9rem;break-inside:avoid}
.k{font-weight:600;margin-bottom:.2rem}
.v{white-space:pre-wrap;background:#f8fafc;border-left:3px solid #93c5fd;padding:.4rem .6rem}
table{border-collapse:collapse;width:100%;font-size:.92rem}
th,td{border:1px solid #cbd5e1;padding:.3rem .45rem;text-align:left;vertical-align:top}
th{background:#eff6ff}
footer{margin-top:2rem;color:#64748b;font-size:.85rem}
@media print{body{margin:0}}
</style></head><body>
<header><h1>${esc(cim)}</h1><div class="meta">${nev ? `Név: <strong>${esc(nev)}</strong> · ` : ''}${datum()} · MI-labor</div></header>
${torzs}
<footer>Készült az MI-labor oldalon: ${lista.length} kitöltött válasz.</footer>
</body></html>`);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 400);
}


/** Minden válasz (és a feliratok) egy JSON-fájlba, hogy másik gépen visszatölthető legyen. */
export function mentesFajlba() {
  const adat = {};
  Object.keys(window.localStorage).filter((k) => k.startsWith(ELOTAG)).forEach((k) => { adat[k] = window.localStorage.getItem(k); });
  const tartalom = JSON.stringify({ tipus: 'mi-labor-mentes', verzio: 1, datum: new Date().toISOString(), adat }, null, 1);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([tartalom], { type: 'application/json' }));
  const nap = new Date().toISOString().slice(0, 10);
  a.download = `mi-labor-mentes-${nap}.json`;
  a.click();
}

/** Visszatöltés egy korábban mentett JSON-fájlból. Visszaadja a betöltött elemek számát. */
export function visszatoltes(szoveg) {
  const f = JSON.parse(szoveg);
  if (!f || f.tipus !== 'mi-labor-mentes' || typeof f.adat !== 'object') throw new Error('Ez nem MI-labor mentésfájl.');
  let n = 0;
  Object.entries(f.adat).forEach(([k, v]) => {
    if (!k.startsWith(ELOTAG) || typeof v !== 'string') return;
    try { JSON.parse(v); } catch (e) { return; }
    if (k === ELOTAG + '_cimkek' || k === ELOTAG + '_szerk') {
      const regi = JSON.parse(window.localStorage.getItem(k) || '{}');
      window.localStorage.setItem(k, JSON.stringify({ ...regi, ...JSON.parse(v) }));
    } else {
      window.localStorage.setItem(k, v);
      n += 1;
    }
  });
  return n;
}

/** Egy modul (vagy minden) válaszának törlése ezen a gépen. */
export function torles(modul) {
  const minta = modul ? new RegExp(`^${ELOTAG}${modul}[:-]`) : new RegExp(`^${ELOTAG}`);
  Object.keys(window.localStorage).filter((k) => minta.test(k)).forEach((k) => window.localStorage.removeItem(k));
}
