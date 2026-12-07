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
