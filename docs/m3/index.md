---
id: index
title: "M3 – Hazugságvadászat"
sidebar_label: "Áttekintés"
sidebar_position: 0
slug: /m3
---

# 🕵️ M3 – Hazugságvadászat

![Modul-illusztráció: M3 – Hazugságvadászat](/img/modulok/m3.svg)

**Hét:** 5, 6

A chatbot mindig magabiztosan válaszol, akkor is, ha nincs igaza. Kitalál évszámot, nevet, sőt nem létező könyvet és weboldalt is. Ezt hívjuk hallucinációnak.

## Így haladj

Fentről lefelé haladj. A ⭐ jelű B feladatok a heti 2 órás csoportoknak szólnak.

| | Bejegyzés | Típus | Pont |
|---|---|---|---|
|  | [M3.1 🎯 Indító – Az MI magabiztosan téved](/m3/m3-1) | Anyag |  |
|  | [M3.2 🧪 Kipróbálás – Kapd el a hibát!](/m3/m3-2) | Feladat |  |
| ⭐ | [M3.3 🔗 B – Léteznek a források?](/m3/m3-3) | Feladat |  |
|  | [M3.4 🛠️ Alkotás – Hazugságvadász-plakát](/m3/m3-4) | Feladat | 10 |
| ⭐ | [M3.5 🔬 B – Kísérlet: hogyan kérdezz, hogy kevesebbet hallucináljon?](/m3/m3-5) | Feladat |  |
|  | [M3.6 📜 Az osztály MI-kódexe – a te javaslatod](/m3/m3-6) | Kérdés |  |
|  | [M3.7 ✅ Kilépőjegy – Hazugságvadászat](/m3/m3-7) | Kilépőjegy | 5 |
|  | [M3.8 📓 Napló – M3](/m3/m3-8) | Anyag |  |

📖 [A modul tananyaga](/m3/tananyag)

## A modul egy ábrában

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
