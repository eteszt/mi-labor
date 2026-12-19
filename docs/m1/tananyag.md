---
id: tananyag
title: "Tananyag – Hogyan tanul a gép?"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m1/tananyag
---

# 📖 Hogyan tanul a gép?

*A telefonod felismeri az arcodat, a streamingoldal tudja, milyen zenét szeretsz, a fordító szinte hibátlanul fordít. Egyik mögött sem áll olyan programozó, aki minden szabályt leírt volna. Ezek a rendszerek példákból tanultak. Ebben a tananyagban megnézzük, hogyan.*

## Két út az „okos” géphez

```mermaid
flowchart LR
  subgraph G["Gépi tanulás"]
    direction LR
    G1["Sok példa<br/>+ a jó válaszok"] --> G2(("Tanulás")) --> G3["Modell<br/>(megtalált minta)"]
  end
  subgraph S["Szabályalapú program"]
    direction LR
    S1["Ember leírja<br/>a szabályokat"] --> S2["Program"] --> S3["Válasz"]
  end
  classDef s fill:#f1f5f9,stroke:#64748b,color:#0f172a
  classDef g fill:#dbeafe,stroke:#2563eb,color:#0f172a
  class S1,S2,S3 s
  class G1,G2,G3 g
```

*Ábra: Két út az „okos” géphez*

A hagyományos, szabályalapú programban az ember minden lépést leír: ha a hőmérséklet 25 fok fölött van, kapcsold be a ventilátort. Ez jól működik, ha a szabályok egyértelműek.

De próbáld meg szabályokkal leírni, hogyan néz ki egy macska! Hegyes fül? A hiúznak is van. Bajusz? A kutyának is van. Négy láb? Az asztalnak is. A szabályok sosem érnek véget, mindig van kivétel.

A gépi tanulás ezért másképp működik: nem szabályokat adunk a gépnek, hanem sok példát (ezer képet macskáról, ezret kutyáról), és a gép maga keresi meg a mintázatokat, amelyek alapján szét tudja választani őket.


:::tip[🧪 Próbáld ki!]
Írj 3 szabályt, ami alapján egy gép felismerheti a pizzát egy képen. Találsz olyan képet, ahol a szabályaid csődöt mondanak?
:::

## A gépi tanulás három szava

```mermaid
flowchart LR
  A["1. Tanítóadat<br/>500 kép: macska / kutya"] --> B(("Tanítás"))
  B --> C["2. Modell<br/>a megtalált minta"]
  N["Új, sosem látott kép"] --> C
  C --> D["3. Jóslás<br/>92% macska"]
  classDef d fill:#dcfce7,stroke:#16a34a,color:#0f172a
  classDef m fill:#dbeafe,stroke:#2563eb,color:#0f172a
  class A,N d
  class C,D m
```

*Ábra: A gépi tanulás három szava*

- Tanítóadat: a példák, amelyekből a gép tanul. Minden példához tartozik egy címke (pl. „macska”).
- Modell: amit a gép a példákból megtanult. Nem a képeket tárolja, hanem mintázatokat (formák, színek, élek).
- Jóslás: a modell tippje egy új, sosem látott példára, egy bizonyossággal együtt (pl. „macska, 92%”).

## Miért téved a gép?

A modell csak annyira jó, amilyenek a példái. Ha csak fehér macskákat látott, egy fekete macskánál bizonytalan lesz. Ha minden kutyás képen fű volt a háttérben, könnyen lehet, hogy a fűre tanult rá, nem a kutyára.

A modell nem „érti”, mit lát. Nem tudja, hogy a macska állat, és nem tudja, mi a dorombolás. Csak azt tudja, hogy ez a kép hasonlít azokra, amelyeket macskaként címkéztek.

- Kevés példa → a modell nem tanul meg általánosítani.
- Egyoldalú példák → a modell rossz dologra tanul rá (háttér, fény, egy bizonyos kéz).
- Új helyzet → a modell olyat lát, amilyet még soha, és tippelni kényszerül.

:::tip[🧪 Próbáld ki!]
A Teachable Machine-ben tanítsd be a kő-papír-olló modellt csak a saját kezeddel, aztán kérd meg a padtársadat, hogy próbálja ki. Mi történik?
:::

## Hol találkozol vele?

- Arcfelismerés a telefon feloldásánál
- Ajánlórendszerek: videó, zene, webshop
- Spamszűrő az e-mailben
- Gépi fordítás és beszédfelismerés
- Chatbotok, például a Gemini (ezek is gépi tanulással készültek, csak hatalmas mennyiségű szövegből)

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Gépi tanulás** | Az MI egyik ága: a gép példákból tanul meg egy feladatot, nem előre megírt szabályokból. |
| **Tanítóadat** | A címkézett példák, amelyekből a modell tanul. |
| **Modell** | A tanulás eredménye: a példákban talált mintázatok, amelyekkel a gép új példákra jósol. |
| **Jóslás és bizonyosság** | A modell tippje egy új példára, és hogy mennyire biztos benne (%). |
| **Osztály (class)** | Egy kategória, amit a modellnek fel kell ismernie (pl. Kő, Papír, Olló). |

:::info[✅ Ellenőrizd magad]
1. Mondj egy feladatot, amit könnyű szabályokkal megoldani, és egyet, amit nehéz!
2. Miért nem elég 5 kép egy jó képfelismerő modellhez?
3. Ha egy modell 55%-os bizonyossággal mondja, hogy „olló”, megbízhatsz benne?
:::

## 📚 Források

- Teachable Machine: teachablemachine.withgoogle.com
- Quick, Draw!: quickdraw.withgoogle.com
