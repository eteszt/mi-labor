import React, { useState } from 'react';
import styles from './styles.module.css';

/** Önellenőrző kvíz: adat = { cim, intro, kerdesek: [{ kerdes, valaszok, helyes, visszajelzes }] } */
export default function Kviz({ adat }) {
  const [valasztas, setValasztas] = useState({});
  const [kulcs, setKulcs] = useState(0);
  const n = adat.kerdesek.length;
  const kesz = Object.keys(valasztas).length;
  const jo = adat.kerdesek.filter((q, i) => valasztas[i] === q.helyes).length;

  return (
    <div className={styles.kviz} key={kulcs}>
      <h2 className={styles.cim}>✅ {adat.cim}</h2>
      {adat.intro.split('\n').map((s, i) => <p key={i}>{s}</p>)}
      {adat.kerdesek.map((q, i) => {
        const v = valasztas[i];
        return (
          <div key={i} className={styles.kerdes}>
            <p className={styles.kerdesSzoveg}>{i + 1}. {q.kerdes}</p>
            <div className={styles.valaszok}>
              {q.valaszok.map((sz, j) => {
                let cls = styles.valasz;
                if (v !== undefined) {
                  if (j === q.helyes) cls += ' ' + styles.helyes;
                  else if (j === v) cls += ' ' + styles.hibas;
                }
                return (
                  <button key={j} type="button" className={cls} disabled={v !== undefined}
                    onClick={() => setValasztas({ ...valasztas, [i]: j })}>
                    {String.fromCharCode(65 + j)}) {sz}
                  </button>
                );
              })}
            </div>
            {v !== undefined && (
              <p className={v === q.helyes ? styles.okJo : styles.okRossz}>
                {v === q.helyes ? '✓ Helyes! ' : '✗ Nem ez a jó válasz. '}{q.visszajelzes}
              </p>
            )}
          </div>
        );
      })}
      {kesz === n && (
        <div className={styles.eredmeny}>
          <strong>Eredményed: {jo}/{n}</strong>
          <p>{jo >= n - 1 ? '🎉 Szép munka, mehetsz tovább a következő modulra!' : '🔁 Nézd át újra a diasort és a tananyagot, aztán próbáld újra.'}</p>
          <button type="button" className={styles.ujra} onClick={() => { setValasztas({}); setKulcs(kulcs + 1); }}>Újrakezdem</button>
        </div>
      )}
    </div>
  );
}
