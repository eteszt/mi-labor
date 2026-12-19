---
id: index
title: "M7 – MI és programozás"
sidebar_label: "Áttekintés"
sidebar_position: 0
slug: /m7
---

# 💻 M7 – MI és programozás

![Modul-illusztráció: M7 – MI és programozás](/img/modulok/m7.svg)

**Hét:** 13, 14, 15

Az MI ma már másodpercek alatt ír működő programot. A programozók nagy része használja is. De a generált kód is lehet hibás, és ha nem érted, mit csinál, nem veszed észre.

## Így haladj

Fentről lefelé haladj. A ⭐ jelű B feladatok a heti 2 órás csoportoknak szólnak.

| | Bejegyzés | Típus | Pont |
|---|---|---|---|
|  | [M7.1 🎯 Indító – Az MI kódot ír. De ki ellenőrzi?](/m7/m7-1) | Anyag |  |
|  | [M7.2 🧪 Kipróbálás – Magyarázd el, mit csinál ez a kód!](/m7/m7-2) | Feladat |  |
| ⭐ | [M7.3 🐞 B – Hibakeresés MI-vel és nélküle](/m7/m7-3) | Feladat |  |
|  | [M7.4 🛠️ Alkotás – Saját okos Scratch-projekt gépi tanulással](/m7/m7-4) | Feladat | 10 |
| ⭐ | [M7.5 📈 B – Okosítsd tovább: tanítsd újra a modellt](/m7/m7-5) | Feladat |  |
|  | [M7.6 🧪 Kipróbálás – Teszteld az MI kódját!](/m7/m7-6) | Feladat |  |
| ⭐ | [M7.7 🔄 B – Kódcsere: bővítsd és nézesd át](/m7/m7-7) | Feladat |  |
|  | [M7.8 ✅ Kilépőjegy – MI és programozás](/m7/m7-8) | Kilépőjegy | 5 |
|  | [M7.9 📓 Napló – M7](/m7/m7-9) | Anyag |  |

📖 [A modul tananyaga](/m7/tananyag)

## A modul egy ábrában

```mermaid
flowchart LR
  P["Kódprompt<br/>bemenet, kimenet, nyelv"] --> K["Az MI kódot ír"]
  K --> E{"Érted<br/>minden sorát?"}
  E -- "nem" --> M["Kérj magyarázatot"] --> E
  E -- "igen" --> T{"Teszt<br/>szélső esetekkel:<br/>0, negatív, üres"}
  T -- "hibás" --> J["Javítás"] --> T
  T -- "jó" --> B["Beadhatod"]
  classDef q fill:#fef3c7,stroke:#d97706,color:#0f172a
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  class E,T q
  class B z
```

*Ábra: Az aranyszabály: érts, tesztelj, javíts*
