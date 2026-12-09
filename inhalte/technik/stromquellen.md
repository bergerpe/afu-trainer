---
id: stromquellen
katalog: [T34-03, T34-04]
gegenstand: technik
thema: grundlagen
kernbegriffe: [Batterie, Akku, Netzteil, Solarzelle, Generator, Leerlaufspannung, Innenwiderstand, Kapazität in Ah]
quelle: Grundlagen der Elektrotechnik
status: entwurf
---
## Prüfungsantwort T34-03
- **chemisch**: **Batterien** und **Akkumulatoren** (Akkus, z. B. Blei, Lithium),
- aus dem **Stromnetz**: **Netzteile** (Transformator, Gleichrichter, Regelung),
- aus **Licht**: **Solarzellen**,
- aus **Bewegung**: **Generatoren**, **Lichtmaschine** im Auto,
- außerdem **Brennstoffzellen**.

## Prüfungsantwort T34-04
- **Spannung** in Volt – **Nennspannung** und **Leerlaufspannung** (ohne Last),
- **Innenwiderstand** – je kleiner, desto weniger **bricht die Spannung unter Last ein**,
- **höchster entnehmbarer Strom** in Ampere (Kurzschlussstrom),
- bei Akkus und Batterien die **Kapazität** in **Amperestunden (Ah)**.

## Wozu? T34-03
Funken geht auch **ohne Steckdose**: im Auto, am Berg oder bei einem Stromausfall im Notfunk. Dafür musst du wissen,
welche Stromquellen es gibt und was sie leisten.

## Hintergrund T34-03
Für den **Portabelbetrieb** sind heute **Lithium-Eisenphosphat-Akkus** (LiFePO4) beliebt. Sie sind leicht, liefern
fast die ganze Zeit eine gleichbleibende Spannung von rund 13 V und sind sicherer als andere Lithium-Akkus.

Für den **Notfunk** kombiniert man oft mehrere Quellen: einen Akku, ein **Solarmodul** zum Nachladen und ein
Stromaggregat. Bei **Schaltnetzteilen** muss man auf Störungen achten. Schlecht entstörte Modelle erzeugen ein breites
Rauschen auf Kurzwelle.

## Wozu? T34-04
Ein Funkgerät braucht beim Senden ein **Vielfaches** des Empfangsstroms. Ist der Innenwiderstand zu groß oder das
Netzteil zu schwach, bricht die Spannung beim Senden ein, und das Gerät setzt aus oder sendet verzerrt.

## Hintergrund T34-04
Man kann sich jede reale Quelle als **ideale Spannungsquelle mit einem Widerstand in Reihe** vorstellen. Fließt Strom,
fällt an diesem Innenwiderstand Spannung ab: Klemmenspannung = Leerlaufspannung − I · Rᵢ.

Für den Portabelbetrieb rechnest du mit der **Kapazität**: 7 Ah reichen bei 1 A Durchschnitt etwa 7 Stunden. Ein
100-W-Kurzwellengerät zieht beim Senden rund **20 A**. Darum braucht es dicke Kabel und ein Netzteil mit genug
Reserve. Ein typisches Funknetzteil liefert **13,8 V**, die Spannung einer geladenen 12-V-Autobatterie, für die
Mobilfunkgeräte gebaut sind.

## Quiz
- Welche Kenngröße gibt an, wie lange ein Akku einen Strom liefern kann?
  - [x] die Kapazität in Amperestunden
  - [ ] der Innenwiderstand in Ohm
  - [ ] die Frequenz in Hertz
  - [ ] die Leerlaufspannung in Volt
- Warum sinkt die Spannung einer Stromquelle unter Last?
  - [x] wegen ihres Innenwiderstands
  - [ ] wegen der Frequenz
  - [ ] weil der Strom rückwärts fließt
  - [ ] weil die Leerlaufspannung steigt
- Welche Stromquelle wandelt Licht in elektrische Energie?
  - [x] die Solarzelle
  - [ ] der Akku
  - [ ] die Lichtmaschine
  - [ ] der Transformator
