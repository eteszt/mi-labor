# MI-labor weboldal

Digitális kultúra, 10–11. évfolyam: 18 hetes, gyakorlati MI-bevezető kurzus diákoknak.
Élő oldal: https://eteszt.github.io/mi-labor/

Docusaurus 3, GitHub Pages-re a `.github/workflows/deploy.yml` teszi ki minden `main`-re küldött változás után.

## Honnan jön a tartalom?

A `docs/`, a `sidebars.js` és a `static/letoltes/` **generált**: ne kézzel szerkeszd őket.
A tartalom forrása a projekt `classroom-csomag/forras/*.yaml` fájljai (ezek tanári részeket is tartalmaznak, ezért nincsenek ebben a nyilvános repóban).

Frissítés:

```bash
python3 classroom-csomag/forras/_generator/build.py classroom-csomag        # .docx/.pptx/.xlsx fájlok
python3 classroom-csomag/forras/_generator/build_web.py classroom-csomag .  # weboldal-oldalak
npm run build   # helyi ellenőrzés
```

A tanári útmutatók, a megoldókulcsok és a Gem-utasítások szándékosan nem kerülnek az oldalra.

## Linkek a Classroomba

- Modul: `https://eteszt.github.io/mi-labor/m1` (… `m8`, a 0. modul: `/itt-kezdj`)
- Egy bejegyzés: `https://eteszt.github.io/mi-labor/m1/m1-4` (az azonosítóból: M1.4 → `m1-4`)
- Tananyag: `https://eteszt.github.io/mi-labor/m1/tananyag`
