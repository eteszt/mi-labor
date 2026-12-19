---
id: tananyag
title: "Tananyag – Hazugságvadászat – amikor az MI téved"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m3/tananyag
---

# 📖 Hazugságvadászat – amikor az MI téved

*A chatbotok gyorsan, szépen és magabiztosan válaszolnak. Pont ezért veszélyes, amikor tévednek: a hibás válasz is ugyanolyan meggyőzően hangzik, mint a helyes.*

## Miért talál ki dolgokat az MI?

```mermaid
flowchart LR
  K["Kérdés"] --> M["A modell a<br/>legvalószínűbb<br/>következő szót választja"]
  M --> J["Jól hangzó,<br/>magabiztos mondat"]
  J --> I["Igaz"]
  J --> H["Kitalált<br/>(hallucináció)"]
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  class I z
  class H r
```

*Ábra: Miért talál ki dolgokat az MI?*

A nagy nyelvi modellek (mint a Gemini) hatalmas mennyiségű szövegből tanulták meg, milyen szó milyen szó után következik valószínűleg. Amikor válaszolnak, nem egy adatbázisban keresnek, hanem szövegfolytatást gyártanak.

Ha egy kérdésre sok és egybehangzó szöveget láttak a tanulás során, jó eséllyel helyes választ adnak. Ha a téma ritka, vagy pontos szám, név, dátum kell, könnyen „kitalálnak” egy valószerű, de hamis választ. Ezt hívjuk hallucinációnak.

- Kitalált évszámok és számok
- Nem létező könyvek, cikkek, weboldalak és idézetek
- Összekevert személyek és események
- Elavult információk (a modell tudása egy adott időpontig tart)

## Az ellenőrzés 3 lépése

```mermaid
flowchart TB
  A["Az MI állít valamit"] --> B{"1. Ki mondja?<br/>Van létező forrás?"}
  B -- "nincs" --> X["Gyanús!<br/>ne fogadd el"]
  B -- "van" --> C{"2. Hol van még?<br/>2 független helyen?"}
  C -- "nem találom" --> X
  C -- "megvan" --> D{"3. Mi hiányzik?<br/>dátum, ellenvélemény"}
  D --> E["Elfogadhatod,<br/>a forrást is megadva"]
  classDef q fill:#fef3c7,stroke:#d97706,color:#0f172a
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  class B,C,D q
  class X r
  class E z
```

*Ábra: Az ellenőrzés 3 lépése*

1. Ki mondja? Van-e megnevezett forrás? Létezik-e? Megbízható-e (szakértő, hivatalos szerv, ismert szerkesztőség)?
2. Hol van még? Megtalálod-e az állítást legalább két független, megbízható helyen? A független azt jelenti, hogy nem egymásról másolnak.
3. Mi hiányzik? Mit hagyott ki a válasz? Van-e ellenvélemény? Nem túl szép, hogy igaz legyen?

:::tip[🧪 Próbáld ki!]
Kérdezd meg a Geminit a településed alapításának évéről, majd ellenőrizd a település hivatalos honlapján. Egyezik?
:::

## Hogyan kérdezz, hogy kevesebbet tévedjen?

- Kérd meg, hogy jelezze, ha nem biztos valamiben.
- Adj neki forrást, és kérd, hogy csak abból dolgozzon (erre való a Gemini Notebook).
- Kérj forrásokat, de mindig nyisd meg őket magad.
- Fontos döntésnél (egészség, pénz, jog) soha ne az MI legyen az egyetlen forrás.

## Megbízható források a gyakorlatban

- Tankönyv, lexikon, enciklopédia
- Hivatalos oldalak: minisztérium, KSH, múzeum, egyetem, könyvtár
- Ismert, szerkesztett hírportálok (több helyről is!)
- Wikipédia: jó kiindulás, de mindig nézd meg a lábjegyzetben a forrást

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Hallucináció** | Az MI magabiztos, de hamis állítása. |
| **Független forrás** | Olyan forrás, amely nem egy másikról másol, és nem ugyanattól az MI-től származik. |
| **Tényellenőrzés** | Egy állítás igazságának ellenőrzése megbízható forrásokban. |
| **Nagy nyelvi modell** | Hatalmas szövegmennyiségen tanított MI, amely szöveget ért és alkot (pl. Gemini). |

:::info[✅ Ellenőrizd magad]
1. Miért hallucinál az MI, ha nem szándékosan hazudik?
2. Sorold fel az ellenőrzés 3 lépését!
3. Mondj két módszert, amivel csökkentheted a hallucinációt!
:::
