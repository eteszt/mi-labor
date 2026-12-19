---
id: tananyag
title: "Tananyag – MI mint tanulótárs"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m5/tananyag
---

# 📖 MI mint tanulótárs

*Az MI-vel kétféleképpen lehet tanulni: úgy, hogy ő dolgozik helyetted (és te semmit nem tanulsz), vagy úgy, hogy veled dolgozik (és sokkal gyorsabban fejlődsz). Ez a tananyag a második utat mutatja meg.*

## Hogyan tanul az agy?

```mermaid
flowchart TB
  subgraph A["Aktív"]
    direction LR
    A1["Az MI kikérdez,<br/>te válaszolsz"] --> A2["Hibázol, javítasz"] --> A3["Sok marad meg"]
  end
  subgraph P["Passzív"]
    direction LR
    P1["Elolvasod a kész<br/>összefoglalót"] --> P2["Kevés marad meg"]
  end
  classDef p fill:#f1f5f9,stroke:#64748b,color:#0f172a
  classDef a fill:#dcfce7,stroke:#16a34a,color:#0f172a
  class P1,P2 p
  class A1,A2,A3 a
```

*Ábra: Mi marad meg?*

A tanulás attól működik, hogy az agyad dolgozik: felidéz, összekapcsol, elmagyaráz. Egy kész összefoglaló elolvasása kellemes, de kevés marad meg belőle. Ha viszont téged kérdeznek ki, vagy neked kell elmagyarázni valamit, az emlék sokkal erősebb lesz.

- Aktív felidézés: válaszolj kérdésekre fejből, mielőtt megnéznéd a megoldást.
- Ismétlés időközönként: ma, holnap, egy hét múlva.
- Magyarázd el: ha el tudod magyarázni egy 10 évesnek, akkor érted.

## Gemini Notebook (NotebookLM)

A Gemini Notebook egy forrásalapú MI-eszköz: azokból a forrásokból dolgozik, amelyeket te adsz meg (jegyzet, tankönyvfejezet, cikk, videó). A válaszaiban megmutatja, melyik forrás melyik részéből dolgozott.

- Kvíz és tanulókártyák a forrásaidból
- Gondolattérkép a téma szerkezetéről
- Hangos áttekintés (podcast) és összefoglaló
- Kérdések a forrásaidhoz: „Mi a különbség X és Y között a jegyzetem szerint?”

:::tip[🧪 Próbáld ki!]
Tölts fel egy oldalnyi jegyzetet, és kérd: „Kérdezz ki belőle 5 kérdéssel, egyesével, és csak a válaszom után mondd meg, jó-e.”
:::

## Segítség vagy csalás?

```mermaid
flowchart LR
  Q{"Ki gondolkodott?"}
  Q -- "én, az MI kérdezett,<br/>magyarázott, gyakoroltatott" --> S["Segítség"]
  Q -- "az MI írta meg,<br/>én a sajátomként adom be" --> C["Csalás"]
  S --> N["MI-nyilatkozat a végére"]
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  classDef q fill:#fef3c7,stroke:#d97706,color:#0f172a
  class S,N z
  class C r
  class Q q
```

*Ábra: Segítség vagy csalás?*

Az MI használata nem csalás. Az a csalás, ha valaki más gondolkodását (az MI-ét) a sajátjaként adod be, vagy ha olyankor használod, amikor a tanár kifejezetten nélküle kérte.

- Rendben van: kikérdeztetés, magyarázat kérése, gyakorlófeladat, helyesírás-ellenőrzés (jelezve).
- Attól függ: fordítás, vázlat, ötletelés. Itt a feladat célja és a jelzés dönt.
- Csalás: kész házi vagy fogalmazás beadása sajátként, MI dolgozat közben.

## Szókratészi tanulás

Szókratész, az ókori görög filozófus nem adott kész válaszokat a tanítványainak, hanem kérdéseivel vezette rá őket. Az MI-vel ezt könnyű megcsinálni: csak meg kell kérni rá.


:::tip[🧪 Próbáld ki!]
Írd be a Geminibe: „Nem értem, miért van évszakváltakozás. Ne mondd meg a választ, hanem kérdezz, egyszerre csak egyet, amíg rá nem jövök!”
:::

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Forrásalapú MI** | Olyan MI, amely a megadott forrásokból dolgozik, és hivatkozik rájuk. |
| **Aktív felidézés** | Tanulási módszer: fejből válaszolsz, mielőtt megnéznéd a megoldást. |
| **Szókratészi kérdezés** | Kész válasz helyett kérdésekkel rávezetni valakit a megoldásra. |
| **Akadémiai becsületesség** | A saját és mások (és az MI) munkájának tisztességes jelölése. |

:::info[✅ Ellenőrizd magad]
1. Miért jobb, ha az MI kikérdez, mint ha összefoglalót ír?
2. Mondj egy példát segítségre és egy példát csalásra!
3. Hogyan kérnéd meg az MI-t, hogy szókratészi módon segítsen?
:::
