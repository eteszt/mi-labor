import React, { useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import adat from '@site/src/data/linktar.json';
import styles from './styles.module.css';

// A linktár adatai: src/data/linktar.json. Frissítési útmutató: README.md, „Linktár frissítése”.

const HOZZAFERES = {
  'fiok-nelkul': { cimke: '🔓 Fiók nélkül', leiras: 'bejelentkezés nélkül használható' },
  'iskolai-fiok': { cimke: '🏫 Iskolai fiók', leiras: 'az iskolai Google-fiókoddal' },
  'fiokkal-kerdeses': { cimke: '❔ Fiókot kérhet', leiras: 'lehet, hogy bejelentkezést kér' },
  olvasnivalo: { cimke: '📖 Olvasnivaló', leiras: 'cikk, videó, jelentés' },
};

const MODULOK = {
  bevezeto: 'Bevezető',
  m1: 'M1', m2: 'M2', m3: 'M3', m4: 'M4', m5: 'M5',
  m6: 'M6', m7: 'M7', m8: 'M8', m9: 'M9', m10: 'M10',
};

const MODUL_LINK = { bevezeto: '/bevezeto' };
const modulLink = (m) => MODUL_LINK[m] || `/${m}`;

const UJ_NAPOK = 90;

function datumHu(iso) {
  const [e, h, n] = iso.split('-').map(Number);
  const honapok = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
  return `${e}. ${honapok[h - 1]} ${n}.`;
}

function ujE(link) {
  if (!link.hozzaadva) return false;
  const kulonbseg = (new Date(adat.frissitve) - new Date(link.hozzaadva)) / 86400000;
  return kulonbseg >= 0 && kulonbseg <= UJ_NAPOK;
}

function Kartya({ link, modulokkal = true }) {
  const h = HOZZAFERES[link.hozzaferes];
  return (
    <li className={styles.kartya}>
      <div className={styles.fej}>
        <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.linkCim}>
          {link.cim}
        </a>
        {ujE(link) && <span className={styles.uj} title={`Felvéve: ${datumHu(link.hozzaadva)}`}>🆕 új</span>}
      </div>
      <p className={styles.leiras}>{link.leiras}</p>
      <div className={styles.cimkek}>
        {h && <span className={styles.cimke} title={h.leiras}>{h.cimke}</span>}
        <span className={styles.cimke} title={link.nyelv === 'hu' ? 'magyar nyelvű' : 'angol nyelvű'}>
          {link.nyelv === 'hu' ? '🇭🇺 magyar' : '🇬🇧 angol'}
        </span>
        {modulokkal && link.modulok.map((m) => (
          <Link key={m} to={modulLink(m)} className={styles.modulCimke}>{MODULOK[m] || m}</Link>
        ))}
      </div>
    </li>
  );
}

/** A teljes linktár szűrőkkel. */
export default function Linktar() {
  const [modul, setModul] = useState('');
  const [hozzaferes, setHozzaferes] = useState('');
  const [csakMagyar, setCsakMagyar] = useState(false);
  const [csakUj, setCsakUj] = useState(false);
  const [kereses, setKereses] = useState('');

  const szurt = useMemo(() => {
    const k = kereses.trim().toLowerCase();
    return adat.kategoriak
      .map((kat) => ({
        ...kat,
        linkek: kat.linkek.filter((l) =>
          (!modul || l.modulok.includes(modul)) &&
          (!hozzaferes || l.hozzaferes === hozzaferes) &&
          (!csakMagyar || l.nyelv === 'hu') &&
          (!csakUj || ujE(l)) &&
          (!k || `${l.cim} ${l.leiras}`.toLowerCase().includes(k))),
      }))
      .filter((kat) => kat.linkek.length > 0);
  }, [modul, hozzaferes, csakMagyar, csakUj, kereses]);

  const osszes = adat.kategoriak.reduce((s, k) => s + k.linkek.length, 0);
  const talalat = szurt.reduce((s, k) => s + k.linkek.length, 0);
  const szurve = modul || hozzaferes || csakMagyar || csakUj || kereses;

  return (
    <div>
      <div className={styles.szurok} role="search">
        <input
          type="search"
          className={styles.kereso}
          placeholder="🔎 Keresés a linkek között…"
          value={kereses}
          onChange={(e) => setKereses(e.target.value)}
          aria-label="Keresés a linkek között"
        />
        <select value={modul} onChange={(e) => setModul(e.target.value)} aria-label="Modul">
          <option value="">Minden modul</option>
          {Object.entries(MODULOK).map(([id, nev]) => <option key={id} value={id}>{nev}</option>)}
        </select>
        <select value={hozzaferes} onChange={(e) => setHozzaferes(e.target.value)} aria-label="Hozzáférés">
          <option value="">Bármilyen hozzáférés</option>
          {Object.entries(HOZZAFERES).map(([id, h]) => <option key={id} value={id}>{h.cimke}</option>)}
        </select>
        <label className={styles.pipa}>
          <input type="checkbox" checked={csakMagyar} onChange={(e) => setCsakMagyar(e.target.checked)} /> csak magyar
        </label>
        <label className={styles.pipa}>
          <input type="checkbox" checked={csakUj} onChange={(e) => setCsakUj(e.target.checked)} /> csak 🆕 új
        </label>
      </div>
      <p className={styles.szamlalo}>
        {szurve ? `${talalat} találat ${osszes} linkből` : `${osszes} link`} · utoljára frissítve: {datumHu(adat.frissitve)}
        {szurve && (
          <button type="button" className={styles.torles} onClick={() => { setModul(''); setHozzaferes(''); setCsakMagyar(false); setCsakUj(false); setKereses(''); }}>
            szűrők törlése
          </button>
        )}
      </p>
      {szurt.map((kat) => (
        <section key={kat.id}>
          <h2 id={kat.id}>{kat.cim}</h2>
          <p>{kat.leiras}</p>
          <ul className={styles.racs}>
            {kat.linkek.map((l) => <Kartya key={l.url} link={l} />)}
          </ul>
        </section>
      ))}
      {talalat === 0 && <p>Nincs a szűrésnek megfelelő link.</p>}
    </div>
  );
}

/** Friss hírek idővonala. */
export function LinktarHirek({ db }) {
  const hirek = [...adat.hirek].sort((a, b) => b.datum.localeCompare(a.datum)).slice(0, db || adat.hirek.length);
  return (
    <ul className={styles.hirek}>
      {hirek.map((h) => (
        <li key={h.cim} className={styles.hir}>
          <span className={styles.hirDatum}>{datumHu(h.datum)}</span>
          <div>
            <strong>{h.cim}</strong>
            {' '}
            {h.modulok.map((m) => <Link key={m} to={modulLink(m)} className={styles.modulCimke}>{MODULOK[m] || m}</Link>)}
            <p className={styles.leiras}>
              {h.szoveg} <a href={h.url} target="_blank" rel="noopener noreferrer">Forrás ↗</a>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Egy modulhoz tartozó linkek (a modulok tananyagának végére). */
export function ModulLinkek({ modul }) {
  const linkek = adat.kategoriak.flatMap((k) => k.linkek).filter((l) => l.modulok.includes(modul));
  const hirek = adat.hirek.filter((h) => h.modulok.includes(modul));
  if (linkek.length === 0 && hirek.length === 0) return null;
  return (
    <div className={styles.modulDoboz}>
      <p className={styles.modulDobozCim}>
        🔗 Friss linkek ehhez a modulhoz <span className={styles.szamlalo}>(frissítve: {datumHu(adat.frissitve)})</span>
      </p>
      {hirek.length > 0 && (
        <ul className={styles.modulHirek}>
          {hirek.map((h) => (
            <li key={h.cim}>
              <strong>🗞️ {h.cim}</strong> ({datumHu(h.datum)}): {h.szoveg}{' '}
              <a href={h.url} target="_blank" rel="noopener noreferrer">Forrás ↗</a>
            </li>
          ))}
        </ul>
      )}
      <ul className={styles.racs}>
        {linkek.map((l) => <Kartya key={l.url} link={l} modulokkal={false} />)}
      </ul>
      <p className={styles.szamlalo}>
        Még több link: <Link to="/linktar">🔗 Linktár</Link>
      </p>
    </div>
  );
}
