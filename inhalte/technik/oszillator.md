---
id: oszillator
katalog: [T34-12]
gegenstand: technik
thema: sender-empfaenger
kernbegriffe: [Verstärker, Rückkopplung, Mitkopplung, Schwingkreis, Quarz, Resonanzfrequenz, Frequenzstabilität]
quelle: Grundlagen der Hochfrequenztechnik
status: entwurf
---
## Prüfungsantwort
Ein **Oszillator** erzeugt eine **ungedämpfte Schwingung** bestimmter Frequenz. Er besteht aus einem
**Verstärker** und einer **Rückkopplung** (Mitkopplung): Ein Teil des Ausgangssignals wird **phasenrichtig** an den
Eingang zurückgeführt. Ein **frequenzbestimmendes Glied** – ein **LC-Schwingkreis** oder ein **Quarz** – legt fest,
auf welcher Frequenz er schwingt. Schwingbedingung: Die Verstärkung gleicht die Verluste aus.

::bild oszillator | Der Verstärker gleicht die Verluste aus, das Schwingkreis- oder Quarzglied legt die Frequenz fest.

## Wozu?
Jeder Sender und jeder Überlagerungsempfänger braucht Oszillatoren. Ihre **Frequenzstabilität** entscheidet, ob
du auf der richtigen Frequenz sendest – ein driftender Oszillator lässt dich langsam aus dem Kanal wandern.

## Hintergrund
Man kennt den Effekt von der Rückkopplung zwischen Mikrofon und Lautsprecher: Das Pfeifen ist ein ungewollter
Oszillator. Ein **Quarz** ist sehr frequenzstabil, lässt sich aber kaum verstimmen; ein LC-Oszillator (VFO) ist
abstimmbar, aber temperaturempfindlicher. Moderne Geräte verbinden beides: Ein **PLL**- oder **DDS**-Synthesizer
erzeugt beliebige Frequenzen mit der Genauigkeit eines Quarzes.
## Quiz
- Was erzeugt ein Oszillator?
  - [x] eine ungedämpfte Schwingung bestimmter Frequenz
  - [ ] Gleichspannung aus Wechselspannung
  - [ ] eine Verstärkung des Empfangssignals
  - [ ] eine Anpassung an 50 Ω
- Was braucht ein Oszillator, damit er schwingt?
  - [x] einen Verstärker mit phasenrichtiger Rückkopplung
  - [ ] eine Gegenkopplung
  - [ ] eine Antenne
  - [ ] einen Gleichrichter
- Was bestimmt die Frequenz eines Oszillators?
  - [x] ein LC-Schwingkreis oder ein Quarz
  - [ ] die Betriebsspannung allein
  - [ ] der Lautsprecher
  - [ ] die Länge des Netzkabels
