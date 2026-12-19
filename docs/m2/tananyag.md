---
id: tananyag
title: "Tananyag – Promptműhely – hogyan kérdezz jól egy chatbotot?"
sidebar_label: "📖 Tananyag"
sidebar_position: 1
slug: /m2/tananyag
---

# 📖 Promptműhely – hogyan kérdezz jól egy chatbotot?

*A chatbot nem lát a fejedbe. Csak azt tudja, amit leírsz neki. Ezért ugyanarra a kérdésre két ember egészen más minőségű választ kaphat. A különbség a promptban van.*

## Mi az a prompt?

A prompt az az utasítás vagy kérdés, amit egy MI-nek adsz. Lehet egyetlen szó, de lehet egy hosszabb, részletes leírás is. A nyelvi modellek a prompt alapján „folytatják” a szöveget: minél pontosabb a kiindulás, annál inkább azt kapod, amit szeretnél.


## Az 5 kérdéses prompt-recept

```mermaid
mindmap
  root((Jó prompt))
    Ki legyél?
      szerep
    Mit csinálj?
      a feladat egy mondatban
    Mit kell tudnod?
      háttér, részletek
    Milyen formában?
      hossz, szerkezet, hangnem
    Mire figyelj?
      tiltások, példa
```

*Ábra: Az 5 kérdéses prompt-recept*

- Ki legyél? Adj szerepet: „Legyél egy türelmes matektanár”, „Legyél egy vicces műsorvezető”.
- Mit csinálj? A feladat egy világos mondatban.
- Mit kell tudnod? Háttér: kinek szól, mi a helyzet, milyen adatok kellenek hozzá.
- Milyen formában? Hossz, szerkezet (felsorolás, táblázat), hangnem.
- Mire figyelj? Megkötések: mit ne csináljon, mi a legfontosabb.

:::tip[🧪 Próbáld ki!]
Kérd meg a Geminit: „Magyarázd el a fotoszintézist.” Utána írd meg ugyanezt a recepttel, egy 8. osztályosnak, 5 mondatban, egy hétköznapi hasonlattal. Melyik a jobb?
:::

## Beszélgess vele!

```mermaid
flowchart LR
  P["Prompt"] --> V["Válasz"]
  V --> E{"Jó így?"}
  E -- "igen" --> K["Kész, ellenőrizd!"]
  E -- "nem" --> J["Kérj javítást:<br/>rövidebben, viccesebben,<br/>adj 3 változatot"]
  J --> V
  classDef q fill:#fef3c7,stroke:#d97706,color:#0f172a
  class E q
```

*Ábra: Beszélgess vele: a javítási kör*

Az első válasz ritkán tökéletes. A chatbot emlékszik a beszélgetés korábbi részeire, ezért kérhetsz javítást: „rövidebben”, „viccesebben”, „adj 3 változatot”, „kérdezz vissza, ha valami nem világos”.

Hasznos trükk: kérd meg, hogy előbb kérdezzen tőled. Például: „Mielőtt megírod, tegyél fel 3 kérdést, hogy jobban értsd, mire van szükségem.”


## Mit NE írj be?

```mermaid
flowchart TB
  Q{"Kiírnád az iskola<br/>faliújságjára?"}
  Q -- "igen" --> Z["Beírhatod<br/>pl. egy matekfeladat"]
  Q -- "nem biztos" --> S["Csak óvatosan<br/>vedd ki a neveket, részleteket"]
  Q -- "nem" --> R["Soha<br/>jelszó, lakcím, más fotója"]
  classDef z fill:#dcfce7,stroke:#16a34a,color:#0f172a
  classDef s fill:#fef3c7,stroke:#d97706,color:#0f172a
  classDef r fill:#fee2e2,stroke:#dc2626,color:#0f172a
  class Z z
  class S s
  class R r
```

*Ábra: Mit írhatsz be egy chatbotba?*

Amit beírsz, az a szolgáltatónál tárolódhat. Az iskolai Gemini-fiók nem használja az adataidat a modell tanítására, de ettől még ne írj be olyat, amit nem tennél ki az iskola faliújságjára.

- Jelszó, PIN-kód, bankkártyaadat
- Teljes név lakcímmel, telefonszám
- Egészségügyi adat
- Más emberek adatai, fotói, üzenetei

## Mikor NE használd?

- Ha a feladat célja éppen az, hogy te gyakorolj (pl. fogalmazás, dolgozat).
- Ha nem tudod ellenőrizni a választ, és fontos, hogy igaz legyen.
- Ha a tanár kifejezetten MI nélkül kéri a feladatot.

## 🔤 Fogalmak

| Fogalom | Jelentés |
|---|---|
| **Prompt** | Az utasítás vagy kérdés, amit az MI-nek adsz. |
| **Szerep (persona)** | Az a nézőpont vagy szakértő, akinek a szerepében az MI válaszol. |
| **Iteráció** | A prompt többkörös finomítása a válaszok alapján. |
| **MI-nyilatkozat** | Rövid leírás arról, melyik MI-eszközt, mire és milyen prompttal használtad. |

:::info[✅ Ellenőrizd magad]
1. Sorold fel a prompt-recept 5 kérdését!
2. Mit tennél, ha az MI válasza túl hosszú és túl hivatalos?
3. Mondj 3 adatot, amit soha nem írsz be egy chatbotba!
:::
