---
id: tananyag
title: "Tananyag – Torzítás, etika, adatvédelem"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m6/tananyag
---

# 📖 Torzítás, etika, adatvédelem

*Az MI-t sokszor semlegesnek, „objektívnek” gondoljuk, hiszen egy gép nem lehet elfogult. Csakhogy a gép emberek által gyűjtött adatokból tanul, és ezekben benne vannak az emberek hibái is.*

## Mi az MI-torzítás?

```mermaid
flowchart LR
  A["Egyoldalú tanítóadat<br/>pl. 10 év felvett dolgozói,<br/>főleg férfiak"] --> B(("Tanítás"))
  B --> C["Torz modell"]
  C --> D["Igazságtalan döntés<br/>pl. kiszűri a nőket"]
  D -. "az új adat is torz lesz" .-> A
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  class C,D r
```

*Ábra: Honnan jön a torzítás?*

Torzításról (angolul bias) akkor beszélünk, ha egy MI-rendszer rendszeresen igazságtalanul bánik bizonyos csoportokkal, vagy rosszul működik náluk.

Egy nagy technológiai cég 2014 és 2017 között olyan MI-t fejlesztett, amely önéletrajzokat rangsorolt. A tanítóadat az elmúlt évek felvett dolgozóinak önéletrajza volt, akik túlnyomórészt férfiak voltak. A modell megtanulta, hogy a nőkre utaló kifejezések rosszabb jelöltet jeleznek. A céget nem lehetett „megjavítani”, ezért leállították.

- Egyoldalú adat: a modell csak bizonyos csoportokat látott elég sokszor.
- Történelmi torzítás: a múlt igazságtalan döntései benne vannak az adatban.
- Rossz cél: a modell valami könnyen mérhetőre optimalizál, ami nem azonos azzal, amit szeretnénk.

:::tip[🧪 Próbáld ki!]
Kérd meg a képgenerátort: „egy orvos”, „egy ápoló”, „egy mérnök”. Milyen nemű, korú, bőrszínű embereket rajzol? Miért?
:::

## Etikai kérdések

- Ki a felelős, ha az MI hibázik: a fejlesztő, a cég vagy a felhasználó?
- Mennyire kell érteni, hogyan döntött az MI (átláthatóság)?
- Mikor kell embernek dönteni, még ha a gép gyorsabb is?
- Kinek a munkáját használták a modell tanításához, és kaptak-e érte valamit?

## Az EU MI-rendelete

```mermaid
flowchart LR
  T["Tiltott<br/>társadalmi pontozás, érzelemfelismerés az iskolában"]
  M["Magas kockázat<br/>vizsgák értékelése, felvételi – szigorú szabályok"]
  A["Átláthatóság<br/>chatbot, deepfake – jelölni kell"]
  K["Minimális kockázat<br/>játékok, spamszűrő – szabadon"]
  T --- M --- A --- K
  classDef t fill:#fecaca,stroke:#b91c1c,color:#0f172a
  classDef m fill:#fed7aa,stroke:#c2410c,color:#0f172a
  classDef a fill:#fef08a,stroke:#a16207,color:#0f172a
  classDef k fill:#bbf7d0,stroke:#15803d,color:#0f172a
  class T t
  class M m
  class A a
  class K k
```

*Ábra: Az EU MI-rendelete: 4 kockázati szint*

Az Európai Unió 2024-ben elfogadta a világ első átfogó MI-törvényét. A szabályok lépcsőzetesen lépnek életbe 2025 és 2027 között. Az alapötlet: minél nagyobb a kockázat, annál szigorúbb a szabály.

- Tiltott (elfogadhatatlan kockázat): társadalmi pontozás, az emberek manipulálása, érzelemfelismerés munkahelyen és iskolában (néhány kivétellel).
- Magas kockázat: oktatás (felvételi, vizsgák értékelése), munkaerő-felvétel, hitelbírálat, egészségügy. Szigorú követelmények: emberi felügyelet, dokumentáció, minőségi adat.
- Átláthatósági kötelezettség: a chatbotnak jeleznie kell, hogy gép; a deepfake-et és az MI-vel generált tartalmat jelölni kell.
- Minimális kockázat: spamszűrő, videojáték. Nincs külön szabály.

## Adatlábnyom és adatvédelem

Minden kérdés, amit egy MI-nek felteszel, adat. A szolgáltatások egy része a beszélgetéseket a modellek továbbfejlesztésére is használja, ha ezt nem kapcsolod ki.

Az iskolai Google Workspace for Education fiókkal használt Gemini a szolgáltató szerint nem használja fel a beszélgetéseidet a modell tanítására. Magánfiókoknál nézd át a beállításokat!

- Nézd át, hol látod és hogyan törlöd az előzményeidet.
- Kapcsold ki, ha lehet, hogy a beszélgetéseidből tanuljon.
- Ne írj be személyes adatot (M2 piros lista).

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Torzítás (bias)** | Rendszeres, igazságtalan eltérés egy MI működésében bizonyos csoportok kárára. |
| **EU MI-rendelet** | Az Európai Unió MI-törvénye, amely kockázati szintek szerint szabályoz. |
| **Átláthatóság** | Tudjuk, hogy MI-vel van dolgunk, és érthető, hogyan döntött. |
| **Adatlábnyom** | Az online tevékenységed során rólad keletkező adatok összessége. |

:::info[✅ Ellenőrizd magad]
1. Hogyan kerülhet torzítás egy MI-be, ha senki sem akarta?
2. Mondj egy tiltott és egy magas kockázatú MI-alkalmazást az EU MI-rendelete szerint!
3. Mit tehetsz azért, hogy kisebb legyen az adatlábnyomod?
:::

## 📚 Források

- Az EU MI-rendelete: digital-strategy.ec.europa.eu (keresés: AI Act, magyar nyelven is elérhető)
- Moral Machine (MIT): moralmachine.net
