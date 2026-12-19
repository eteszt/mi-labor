---
id: tananyag
title: "Tananyag – Képgenerálás és deepfake"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m4/tananyag
---

# 📖 Képgenerálás és deepfake

*A képgeneráló MI-k pár másodperc alatt készítenek fotónak látszó képeket egyetlen mondatból. Ez új lehetőség az alkotásban, és új veszély a megtévesztésben.*

## Hogyan működik a képgenerálás?

```mermaid
flowchart LR
  Z["Véletlen zaj"] --> L1["1. lépés<br/>elmosódott foltok"]
  L1 --> L2["2. lépés<br/>formák"]
  L2 --> L3["...sok lépés..."]
  L3 --> K["Kész kép"]
  P["Prompt:<br/>tárgy, stílus, kompozíció,<br/>fény, hangulat"] -. "minden lépést irányít" .-> L2
  classDef p fill:#fef3c7,stroke:#d97706,color:#0f172a
  classDef k fill:#dbeafe,stroke:#2563eb,color:#0f172a
  class P p
  class K k
```

*Ábra: Hogyan készül egy MI-kép?*

A képgeneráló modellek több százmillió kép és a hozzájuk tartozó leírás alapján tanultak. Megtanulták, hogy a szavak („macska”, „naplemente”, „akvarell”) milyen képi mintázatokkal járnak együtt.

A legtöbb mai modell véletlenszerű zajból indul, és sok lépésben, a prompt alapján „kitisztítja” a képet, amíg valami felismerhető nem lesz belőle. Ezért ad ugyanaz a prompt minden alkalommal kicsit más képet.


## A jó képprompt

- Tárgy: mi vagy ki van a képen, mit csinál?
- Stílus: fotó, akvarell, olajfestmény, képregény, 3D, pixel art…
- Kompozíció: közeli, totál, madártávlat, középen, szimmetrikus…
- Fény és színek: naplemente, neon, pasztell, sötét, kontrasztos
- Hangulat: vidám, titokzatos, nyomasztó, nyugodt

:::tip[🧪 Próbáld ki!]
Generálj képet ezzel: „bagoly”. Aztán ezzel: „egy kis bagoly ül egy könyvhalom tetején egy régi könyvtárban, gyertyafény, meleg színek, akvarell stílus, közeli”. Mi a különbség?
:::

## Szerzői jog és jelölés

A szerzői jog az ember szellemi alkotását védi. Egy pusztán MI-vel, egyetlen prompttal készült képet ezért általában nem véd szerzői jog. Ha viszont te alakítod, szerkeszted, más elemekkel kombinálod, a te alkotói munkád is benne van.

Vitás kérdés, hogy jogos-e a modelleket művészek képein tanítani az engedélyük nélkül. Erről most is folynak perek és viták.

- Mindig jelöld: „MI-vel készült” vagy „Borítókép: MI-vel készült”.
- Valódi, élő emberről ne generálj képet, főleg ne lejárató céllal.
- Ne add ki MI-képet saját rajzként vagy fotóként.

## Deepfake-ek és csalások

A deepfake valódi ember arcát, hangját vagy mozgását utánzó, MI-vel készült kép, videó vagy hangfelvétel. Pár másodpercnyi hangfelvételből ma már utánozható valaki hangja.

Az EU MI-rendelete előírja, hogy a deepfake-et jelölni kell. A csalók persze ezt nem tartják be.

- „Unokázós” csalás: a hozzátartozó hangján kérnek sürgősen pénzt.
- Hamis hírességvideók befektetési csalásokhoz.
- Lejárató, hamis képek és videók valakiről (ez zaklatás, és bűncselekmény is lehet).

## Mit tegyél, ha veled történik?

```mermaid
flowchart LR
  A["Gyanús hang, videó vagy kép<br/>pl. a „barátod” pénzt kér"] --> B["Állj meg!<br/>ne utalj, ne küldj semmit"]
  B --> C["Ellenőrizd egy másik,<br/>ismert csatornán<br/>(hívd fel a saját számán)"]
  C --> D["Szólj egy felnőttnek"]
  D --> E["Jelentsd a platformon,<br/>ments képernyőképet"]
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  class A r
  class E z
```

*Ábra: Mit tegyél, ha deepfake-kel próbálnak becsapni?*

- Állj meg: a sürgetés a csalás jele.
- Ellenőrizd másik csatornán: hívd vissza az ismerőst a saját, ismert számán. Beszéljetek meg a családban egy „családi jelszót”.
- Ne küldj pénzt, kódot, képet.
- Ha rólad terjed hamis tartalom: ments el bizonyítékot (képernyőkép, link), jelentsd a platformon, és szólj egy felnőttnek.
- Segítség: szüleid, osztályfőnök, iskolapszichológus, Kék Vonal (116-111), sürgős esetben rendőrség (112).

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Képgeneráló modell** | MI, amely szöveges leírásból képet készít. |
| **Deepfake** | Valódi személy arcát, hangját vagy mozgását utánzó, MI-vel készült hamis tartalom. |
| **Szerzői jog** | Az ember szellemi alkotásait védő jog. |
| **MI-jelölés** | Annak feltüntetése, hogy egy tartalom MI-vel készült. |

:::info[✅ Ellenőrizd magad]
1. Sorold fel a jó képprompt 5 elemét!
2. Miért nem véd általában szerzői jog egy pusztán MI-vel készült képet?
3. Mi az első lépés, ha egy ismerős hangján sürgős pénzkérés érkezik?
:::
