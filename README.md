# MI-labor weboldal

18 hetes, gyakorlati MI-bevezető kurzus középiskolásoknak.
Élő oldal: https://eteszt.github.io/mi-labor/

Docusaurus 3, GitHub Pages-re a `.github/workflows/deploy.yml` teszi ki minden `main`-re küldött változás után.

## Honnan jön a tartalom?

A `docs/`, a `sidebars.js` és a `static/letoltes/` **generált**: ne kézzel szerkeszd őket.
A tartalom forrása és a tanári anyag a privát `eteszt/mi-labor-tanari` repóban van (`forras/*.yaml`); a frissítés lépései annak README-jében.

Frissítés:

```bash
python3 forras/_generator/abrak.py <csomag> <mmdc>     # ábrák PNG-be
python3 forras/_generator/build.py <csomag>            # .docx/.pptx/.xlsx fájlok
python3 forras/_generator/build_web.py <csomag> .      # weboldal-oldalak
npm run build   # helyi ellenőrzés
```

A tanári útmutatók és a megoldókulcsok szándékosan nem kerülnek az oldalra.

## Linkek

- Modul: `https://eteszt.github.io/mi-labor/m1` (… `m8`, a 0. modul: `/itt-kezdj`)
- Egy bejegyzés: `https://eteszt.github.io/mi-labor/m1/m1-4` (az azonosítóból: M1.4 → `m1-4`)
- Tananyag: `https://eteszt.github.io/mi-labor/m1/tananyag`
