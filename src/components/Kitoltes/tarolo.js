import { useEffect, useState } from 'react';

export const ELOTAG = 'mi-labor:';

/** A böngészőben (localStorage) megjegyzett érték. SSR alatt üres. */
export function useTarolt(kulcs, alap) {
  const teljes = ELOTAG + kulcs;
  const [ertek, setErtek] = useState(alap);
  useEffect(() => {
    try {
      const v = window.localStorage.getItem(teljes);
      if (v !== null) setErtek(JSON.parse(v));
    } catch (e) { /* nem baj */ }
  }, [teljes]);
  const mentes = (v) => {
    setErtek(v);
    try { window.localStorage.setItem(teljes, JSON.stringify(v)); } catch (e) { /* nem baj */ }
  };
  return [ertek, mentes];
}

/** Címke a „Válaszaim” oldalhoz: kulcs -> olvasható felirat. */
export function cimkezes(kulcs, felirat) {
  try {
    const c = JSON.parse(window.localStorage.getItem(ELOTAG + '_cimkek') || '{}');
    if (c[kulcs] !== felirat) { c[kulcs] = felirat; window.localStorage.setItem(ELOTAG + '_cimkek', JSON.stringify(c)); }
  } catch (e) { /* nem baj */ }
}

/** Szerkezet (oszlopok, kártyák, elemek) a PDF-hez és a Válaszaim oldalhoz. */
export function szerkezet(kulcs, meta) {
  try {
    const c = JSON.parse(window.localStorage.getItem(ELOTAG + '_szerk') || '{}');
    const uj = JSON.stringify(meta);
    if (JSON.stringify(c[kulcs]) !== uj) { c[kulcs] = meta; window.localStorage.setItem(ELOTAG + '_szerk', JSON.stringify(c)); }
  } catch (e) { /* nem baj */ }
}
