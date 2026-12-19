---
id: tananyag
title: "Tananyag – MI és programozás"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m7/tananyag
---

# 📖 MI és programozás

*A mesterséges intelligencia ma már nemcsak programokból áll, hanem programokat is ír. A programozók egyre nagyobb része használ MI-asszisztenst. Ettől azonban a programozás nem lett felesleges: aki érti a kódot, az tudja ellenőrizni az MI munkáját.*

## Mire jó az MI a programozásban?

- Magyarázat: elmagyarázza, mit csinál egy ismeretlen kód.
- Hibakeresés: értelmezi a hibaüzenetet, és megmutatja, hol lehet a hiba.
- Kódírás: egy leírás alapján megírja a program vázát.
- Tanulás: példákat, gyakorlófeladatokat ad.

## A jó kódprompt

- Mit csináljon a program? Mi a bemenet, mi a kimenet?
- Milyen nyelven, milyen környezetben? (Python, online szerkesztő)
- Kinek magyarázza? („Kezdő vagyok, magyarázd el soronként.”)
- Mit NE csináljon? („Ne javítsd ki, csak adj tippet.”)

:::tip[🧪 Próbáld ki!]
Kérd meg a Geminit: „Kezdő vagyok. Írj egy 5 soros Python-programot, ami bekér egy számot, és kiírja, páros-e. Utána magyarázd el soronként.”
:::

## Miért kell tesztelni?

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

Az MI által írt kód gyakran lefut, és a legtöbb esetben jó eredményt ad. A hibák a ritka, „szélső” eseteknél bújnak meg: nulla, negatív szám, üres bemenet, elgépelés, különleges évszám.

A tesztelés lényege, hogy a program futtatása ELŐTT leírod, mit vársz, aztán összehasonlítod a kapott eredménnyel. Ha előbb futtatod, könnyen elhiszed, hogy amit látsz, az jó.


```python
# Teszteset: bemenet → várt eredmény
# szokoev(2024) → True
# szokoev(1900) → False   (100-zal osztható, 400-zal nem)
# szokoev(2000) → True    (400-zal osztható)
```

## Gépi tanulás Scratch-ben

A Machine Learning for Kids oldalon saját modellt tanítasz példákkal (mint az M1-ben a Teachable Machine-nel), aztán a modellt Scratch-blokként beépíted a programodba. Így a programod „okos” lesz: nem szabályokkal, hanem példák alapján dönt.


## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Változó** | Névvel ellátott tároló egy értéknek (pl. pont_en = 0). |
| **Elágazás (if/else)** | A program egy feltételtől függően mást csinál. |
| **Ciklus (for)** | Utasítások ismétlése. |
| **Függvény** | Névvel ellátott, újrahasználható programrész (pl. szokoev(ev)). |
| **Teszteset** | Bemenet és a hozzá várt eredmény, amivel a program helyességét ellenőrizzük. |
| **Szélső eset** | Szokatlan vagy határon lévő bemenet, ahol a hibák gyakran rejtőznek. |

:::info[✅ Ellenőrizd magad]
1. Miért kell a várt eredményt a futtatás ELŐTT leírni?
2. Mondj 3 szélső esetet egy olyan programhoz, ami jegyátlagot számol!
3. Hogyan kérnél segítséget az MI-től úgy, hogy közben tanulj is?
:::

## 📚 Források

- Online Python-szerkesztő: programiz.com/python-programming/online-compiler
- Machine Learning for Kids: machinelearningforkids.co.uk
