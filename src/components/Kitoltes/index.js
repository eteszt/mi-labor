import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { useTarolt, cimkezes, szerkezet, ELOTAG } from './tarolo';
import { gyujt, modulNev, pdfAblak, szovegge, mentesFajlba, visszatoltes, torles } from './export';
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
  useEffect(() => { cimkezes(id, cim || 'Táblázat'); szerkezet(id, { tipus: 'tabla', oszlopok, elotoltes, n }); }, [id, cim]);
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
  useEffect(() => { cimkezes(id, 'Kártyarendezés'); szerkezet(id, { tipus: 'kartya', kartyak, oszlopok }); }, [id]);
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
  useEffect(() => { cimkezes(id, 'Pipálós lista'); szerkezet(id, { tipus: 'pipa', elemek }); }, [id]);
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

const NEM_HASZNALT = 'A feladat megoldásához nem használtam generatív mesterséges intelligenciát.';

function NemHasznaltam({ id }) {
  const [v, setV] = useTarolt(id, '');
  useEffect(() => cimkezes(id, 'Generatív MI használata'), [id]);
  return (
    <label className={styles.nemHasznalt}>
      <input type="checkbox" checked={!!v} onChange={(e) => setV(e.target.checked ? NEM_HASZNALT : '')} /> {NEM_HASZNALT}
    </label>
  );
}

/** MI-nyilatkozat: vagy a „nem használtam” pipa, vagy a négy kérdés kitölthetően. */
export function MINyilatkozat({ id }) {
  return (
    <div className={styles.nyilatkozat}>
      <p className={styles.kerdes}>✍️ MI-nyilatkozat</p>
      <NemHasznaltam id={`${id}:nyil0`} />
      <details>
        <summary>Ha ennél a feladatnál MI-t használtál, nyisd le, és válaszolj a négy kérdésre</summary>
        <Valasz id={`${id}:nyil1`} kerdes="1. Melyik MI-eszközt használtam?" sorok={1} />
        <Valasz id={`${id}:nyil2`} kerdes="2. Mire használtam? (ötlet, szöveg, kép, javítás, ellenőrzés…)" sorok={2} />
        <Valasz id={`${id}:nyil3`} kerdes="3. Mi volt a legfontosabb promptom?" sorok={2} />
        <Valasz id={`${id}:nyil4`} kerdes="4. Mit ellenőriztem vagy javítottam az MI munkáján?" sorok={2} />
      </details>
    </div>
  );
}

/** Modulonkénti beküldés: PDF a modul összes válaszából. */
export function Bekuldes({ modul }) {
  const [nev, setNev] = useTarolt('_nev', '');
  const [lista, setLista] = useState(null);
  const [masolva, setMasolva] = useState(false);
  const frissit = () => setLista(gyujt(modul));
  useEffect(() => { frissit(); const t = setInterval(frissit, 3000); return () => clearInterval(t); }, [modul]);
  const nyomtat = () => { const l = gyujt(modul); setLista(l); pdfAblak(`${modulNev(modul)} – válaszaim`, nev, l); };
  const masol = () => { const l = gyujt(modul); setLista(l); navigator.clipboard.writeText(szovegge(`${modulNev(modul)} – válaszaim`, nev, l)); setMasolva(true); };
  return (
    <div className={styles.bekuldes}>
      <p className={styles.bekuldesCim}>📤 Beküldés: mentsd PDF-be a modul válaszait</p>
      <p>Ha végeztél a modullal, egy gombnyomással PDF-et készíthetsz <strong>az ebben a modulban kitöltött összes válaszodból</strong> (tananyag, feladatok, kilépőjegy, napló). Ezt a PDF-et küldd el a tanárodnak úgy, ahogy megbeszéltétek.</p>
      <label className={styles.valasz}>
        <span className={styles.kerdes}>A neved (rákerül a PDF-re):</span>
        <input className={styles.nevMezo} value={nev} onChange={(e) => setNev(e.target.value)} placeholder="Vezetéknév Keresztnév, osztály" />
      </label>
      <p className={styles.mentve}>{lista ? `${lista.length} kitöltött válasz ebben a modulban` : ''}</p>
      <div className={styles.gombsor}>
        <button type="button" onClick={nyomtat} className={styles.fogomb}>📄 PDF készítése</button>
        <button type="button" onClick={masol}>{masolva ? '✓ Kimásolva' : '📋 Másolás szövegként'}</button>
        <button type="button" className={styles.veszely} onClick={() => { if (window.confirm(`Biztosan törlöd a(z) ${modulNev(modul)} modul válaszait ezen a gépen? Előbb mentsd el őket PDF-be!`)) { torles(modul); window.location.reload(); } }}>🗑️ A modul válaszainak törlése ezen a gépen</button>
      </div>
      <details>
        <summary onClick={frissit}>Mi kerül a PDF-be? (előnézet)</summary>
        {lista && lista.length === 0 && <p>Ebben a modulban még nincs kitöltött válaszod ezen a gépen.</p>}
        {lista && lista.map((s) => (
          <div key={s.kulcs} className={styles.valaszaimElem}>
            <strong>{s.feladat} · {s.cim}</strong>
            <p>{s.szoveg}</p>
          </div>
        ))}
      </details>
      <p className={styles.apro}>A PDF-hez a megnyíló ablakban válaszd a „Mentés PDF-ként” célt. Ha nem nyílik meg, engedélyezd a felugró ablakokat ennél az oldalnál. Minden óra végén készíts biztonsági mentést: a <Link to="/valaszaim">Válaszaim</Link> oldalon mentsd fájlba a munkádat, és tedd fel a Google Drive-odra. Törölni csak akkor kell, ha másokkal közös felhasználói fiókot használsz.</p>
    </div>
  );
}

const MODULOK = ['0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10'];

/** Az összes eddigi válasz egy helyen: modulonkénti PDF, másolás, letöltés, törlés. */
export function Valaszaim() {
  const [lista, setLista] = useState(null);
  const [nev, setNev] = useTarolt('_nev', '');
  const [uzenet, setUzenet] = useState('');
  const betolt = () => setLista(MODULOK.map((m) => ({ m, elemek: gyujt(m) })));
  useEffect(betolt, []);
  if (!lista) return null;
  const mind = lista.flatMap((x) => x.elemek);
  const szoveg = szovegge('MI-labor – minden válaszom', nev, mind);
  const letolt = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([szoveg], { type: 'text/plain;charset=utf-8' }));
    a.download = 'mi-labor-valaszaim.txt'; a.click();
  };
  const torol = () => {
    if (!window.confirm('Biztosan törlöd az összes válaszodat ezen a gépen? Ha még nem mentetted el őket fájlba vagy PDF-be, elvesznek.')) return;
    torles();
    betolt();
  };
  const betoltFajlbol = (e) => {
    const fajl = e.target.files && e.target.files[0];
    if (!fajl) return;
    const olvaso = new FileReader();
    olvaso.onload = () => {
      try { const n = visszatoltes(String(olvaso.result)); setUzenet(`✓ ${n} válasz visszatöltve. Frissítsd az oldalt, és a mezőkben is látni fogod őket.`); betolt(); }
      catch (err) { setUzenet('⚠️ Ezt a fájlt nem sikerült betölteni. Egy korábban innen mentett .json fájlt válassz.'); }
    };
    olvaso.readAsText(fajl);
    e.target.value = '';
  };
  return (
    <div>
      <label className={styles.valasz}>
        <span className={styles.kerdes}>A neved (rákerül a PDF-re):</span>
        <input className={styles.nevMezo} value={nev} onChange={(e) => setNev(e.target.value)} placeholder="Vezetéknév Keresztnév, osztály" />
      </label>
      <div className={styles.gombsor}>
        <button type="button" onClick={() => pdfAblak('MI-labor – minden válaszom', nev, mind)}>📄 PDF az összes válaszból</button>
        <button type="button" onClick={() => navigator.clipboard.writeText(szoveg)}>📋 Másolás</button>
        <button type="button" onClick={letolt}>📝 Letöltés szövegként</button>
      </div>
      <div className={styles.bekuldes}>
        <p className={styles.bekuldesCim}>💾 Mentés és folytatás másik gépen</p>
        <p>A <strong>Mentés fájlba</strong> gomb egy kis <code>.json</code> fájlba menti az összes válaszodat. Tedd el a Google Drive-odra vagy pendrive-ra. Másik gépen a <strong>Visszatöltés fájlból</strong> gombbal ott folytathatod, ahol abbahagytad.</p>
        <div className={styles.gombsor}>
          <button type="button" className={styles.fogomb} onClick={mentesFajlba}>💾 Mentés fájlba</button>
          <label className={styles.fajlGomb}>📂 Visszatöltés fájlból<input type="file" accept=".json,application/json" onChange={betoltFajlbol} /></label>
          <button type="button" onClick={torol} className={styles.veszely}>🗑️ Minden válaszom törlése ezen a gépen</button>
        </div>
        {uzenet && <p className={styles.mentve}>{uzenet}</p>}
        <p className={styles.apro}>Minden óra végén mentsd fájlba a munkádat, és töltsd fel a Google Drive-odra. Másik gépen innen töltheted vissza. A törlés csak akkor kell, ha másokkal közös felhasználói fiókot használsz.</p>
      </div>
      {mind.length === 0 && <p>Még nincs kitöltött válaszod ezen a gépen.</p>}
      {lista.filter((x) => x.elemek.length).map((x) => (
        <section key={x.m}>
          <h2>{modulNev(x.m)} <small>({x.elemek.length} válasz)</small></h2>
          <div className={styles.gombsor}>
            <button type="button" className={styles.fogomb} onClick={() => pdfAblak(`${modulNev(x.m)} – válaszaim`, nev, x.elemek)}>📄 PDF ebből a modulból</button>
          </div>
          {x.elemek.map((s) => (
            <div key={s.kulcs} className={styles.valaszaimElem}>
              <strong>{s.feladat} · {s.cim}</strong>
              <p>{s.szoveg}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
