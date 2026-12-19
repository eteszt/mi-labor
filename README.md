# MI-labor weboldal

Gyakorlati MI-bevezető kurzus középiskolásoknak, önálló haladásra is.
Élő oldal: https://eteszt.github.io/mi-labor/

Docusaurus 3. A `.github/workflows/deploy.yml` minden `main`-re küldött változás után kiteszi GitHub Pages-re.

## Felépítés

Modulonként három oldal:

| Oldal | Link | Tartalom |
|---|---|---|
| Tananyag | `/m1` … `/m10` | olvasmányos szöveg, ábrák (Mermaid), kipróbálható promptok, „Próbáld ki”, fogalomtár, „Ellenőrizd magad” |
| Feladatok | `/m1/feladatok` | lépésről lépésre, MI-segéd promptok, kitölthető mezők és táblázatok, MI-nyilatkozat; egy feladat: `/m1/feladatok#m1-4` |
| Kilépőjegy és napló | `/m1/kilepojegy` | önellenőrző kvíz, napló, **Beküldés** (PDF a modul összes válaszából) |

Ezen kívül: `/` (kezdőlap), `/itt-kezdj`, `/valaszaim` (minden válasz, modulonkénti PDF), `/ertekeles`.

## Szerkesztés

A `docs/**/*.mdx` fájlok kézzel szerkesztett tartalmak, ezek az igazság forrásai a diákoldalra (`KÉZZEL ÍRT` jelölés). A régi yaml-ből generáló lépések (`build_web.py`) az oldalhoz már nem használatosak.

Kitölthető elemek (globálisan használhatók az MDX-ben, `src/components/Kitoltes`):

- `<Valasz id="m3-2:v1" kerdes="…" sorok={3} />`
- `<Tablazat id="…" cim="…" oszlopok={[…]} sorok={4} elotoltes={[[…]]} />`
- `<Kartyak id="…" kartyak={[…]} oszlopok={[…]} />`
- `<Pipak id="…" elemek={[…]} />`
- `<MINyilatkozat id="m3-2" />`
- `<Bekuldes modul="m3" />` és `<Valaszaim />`
- `<Kviz id="m3" adat={…} />` (`src/components/Kviz`)

Az azonosító eleje (`m3`, `m3-2`, `0`) dönti el, melyik modul PDF-jébe kerül a válasz. A válaszok csak a diák böngészőjében tárolódnak (localStorage, `mi-labor:` előtag); szerverre semmi nem kerül.

A tanári útmutatók és a megoldókulcsok a privát `eteszt/mi-labor-tanari` repóban vannak, és szándékosan nem kerülnek az oldalra.

```bash
npm ci
npm run build   # helyi ellenőrzés
```
