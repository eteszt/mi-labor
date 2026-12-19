import React, { useEffect, useState } from 'react';
import { useTarolt, cimkezes, ELOTAG } from './tarolo';
import styles from './styles.module.css';

/** Szöveges válaszmező. Az oldal megjegyzi, amit beírsz. */
export function Valasz({ id, kerdes, sorok = 3, minta = '' }) {
  const [v, setV] = useTarolt(id, '');
  useEffect(() => cimkezes(id, kerdes), [id, kerdes]);
  return (
    <label className={styles.valasz}>
      <span className={styles.kerdes}>{kerdes}</span>
      <textarea rows={sorok} value={v} placeholder={minta || 'Írd ide a válaszod…'} onChange={(e) => setV(e.target.value)} />
      {v && <span className={styles.mentve}>✓ megjegyezve ezen a gépen</span>}
    </label>
  );
}

/** Kitölthető táblázat. elotoltes: már kitöltött sorok (első oszlopaik). */
export function Tablazat({ id, cim, oszlopok, sorok = 4, elotoltes = [] }) {
  const n = Math.max(sorok, elotoltes.length);
  const [adat, setAdat] = useTarolt(id, {});
  useEffect(() => cimkezes(id, cim || 'Táblázat'), [id, cim]);
  const allit = (r, c, val) => setAdat({ ...adat, [`${r}-${c}`]: val });
  return (
    <div className={styles.tablaKeret}>
      {cim && <p className={styles.kerdes}>{cim}</p>}
      <table className={styles.tabla}>
        <thead><tr>{oszlopok.map((o, i) => <th key={i}>{o}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: n }).map((_, r) => (
            <tr key={r}>
              {oszlopok.map((_, c) => {
                const elo = elotoltes[r] && elotoltes[r][c];
                return <td key={c}>{elo ? <span>{elo}</span> :
                  <input value={adat[`${r}-${c}`] || ''} onChange={(e) => allit(r, c, e.target.value)} aria-label={oszlopok[c]} />}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Kártyarendező: minden kártyát egy oszlopba sorolsz. */
export function Kartyak({ id, kartyak, oszlopok }) {
  const [v, setV] = useTarolt(id, {});
  useEffect(() => cimkezes(id, 'Kártyarendezés'), [id]);
  return (
    <div className={styles.kartyak}>
      {kartyak.map((k, i) => (
        <div key={i} className={styles.kartya}>
          <span>{k}</span>
          <div className={styles.kartyaGombok}>
            {oszlopok.map((o, j) => (
              <button type="button" key={j} className={v[i] === j ? styles.valasztott : ''} onClick={() => setV({ ...v, [i]: j })}>{o}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Pipálható lista (pl. haladási térkép). */
export function Pipak({ id, elemek }) {
  const [v, setV] = useTarolt(id, {});
  useEffect(() => cimkezes(id, 'Haladás'), [id]);
  const kesz = elemek.filter((_, i) => v[i]).length;
  return (
    <div className={styles.pipak}>
      {elemek.map((e, i) => (
        <label key={i} className={v[i] ? styles.pipaKesz : ''}>
          <input type="checkbox" checked={!!v[i]} onChange={(ev) => setV({ ...v, [i]: ev.target.checked })} /> {e}
        </label>
      ))}
      <p className={styles.mentve}>{kesz}/{elemek.length} kész</p>
    </div>
  );
}

/** MI-nyilatkozat: a négy kérdés kitölthetően. */
export function MINyilatkozat({ id }) {
  return (
    <details className={styles.nyilatkozat}>
      <summary className={styles.kerdes}>✍️ MI-nyilatkozat – töltsd ki, ha ennél a feladatnál MI-t használtál</summary>
      <Valasz id={`${id}:nyil1`} kerdes="1. Melyik MI-eszközt használtam?" sorok={1} />
      <Valasz id={`${id}:nyil2`} kerdes="2. Mire használtam? (ötlet, szöveg, kép, javítás, ellenőrzés…)" sorok={2} />
      <Valasz id={`${id}:nyil3`} kerdes="3. Mi volt a legfontosabb promptom?" sorok={2} />
      <Valasz id={`${id}:nyil4`} kerdes="4. Mit ellenőriztem vagy javítottam az MI munkáján?" sorok={2} />
    </details>
  );
}

/** Az összes eddigi válasz egy helyen: nyomtatás, másolás, letöltés, törlés. */
export function Valaszaim() {
  const [lista, setLista] = useState(null);
  const betolt = () => {
    const cimkek = JSON.parse(localStorage.getItem(ELOTAG + '_cimkek') || '{}');
    const sor = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k.startsWith(ELOTAG) || k === ELOTAG + '_cimkek') continue;
      const kulcs = k.slice(ELOTAG.length);
      let v = JSON.parse(localStorage.getItem(k));
      if (v === '' || v === null) continue;
      if (typeof v === 'object') {
        const ertekek = Object.values(v);
        if (kulcs.includes(':tabla')) v = Object.entries(v).filter(([, x]) => x).map(([p, x]) => { const [r, c] = p.split('-'); return `${+r + 1}. sor, ${+c + 1}. oszlop: ${x}`; }).join('\n');
        else if (ertekek.every((x) => typeof x === 'boolean')) v = `${ertekek.filter(Boolean).length} elem kipipálva`;
        else v = `${ertekek.length} kártya besorolva`;
      }
      if (!v || v === '{}') continue;
      sor.push({ kulcs, cim: cimkek[kulcs] || kulcs, v: String(v) });
    }
    sor.sort((a, b) => a.kulcs.localeCompare(b.kulcs, 'hu', { numeric: true }));
    setLista(sor);
  };
  useEffect(betolt, []);
  if (!lista) return null;
  const szoveg = lista.map((s) => `${s.kulcs.split(':')[0].toUpperCase()} – ${s.cim}\n${s.v}\n`).join('\n');
  const letolt = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([szoveg], { type: 'text/plain;charset=utf-8' }));
    a.download = 'mi-labor-valaszaim.txt'; a.click();
  };
  const torol = () => {
    if (!window.confirm('Biztosan törlöd az összes válaszodat ezen a gépen?')) return;
    Object.keys(localStorage).filter((k) => k.startsWith(ELOTAG)).forEach((k) => localStorage.removeItem(k));
    betolt();
  };
  return (
    <div>
      <div className={styles.gombsor}>
        <button type="button" onClick={() => window.print()}>🖨️ Nyomtatás / PDF</button>
        <button type="button" onClick={() => navigator.clipboard.writeText(szoveg)}>📋 Másolás</button>
        <button type="button" onClick={letolt}>💾 Letöltés szövegként</button>
        <button type="button" onClick={torol} className={styles.veszely}>🗑️ Minden törlése</button>
      </div>
      {lista.length === 0 && <p>Még nincs kitöltött válaszod ezen a gépen.</p>}
      {lista.map((s) => (
        <div key={s.kulcs} className={styles.valaszaimElem}>
          <strong>{s.kulcs.split(':')[0].toUpperCase()} · {s.cim}</strong>
          <p>{s.v}</p>
        </div>
      ))}
    </div>
  );
}
