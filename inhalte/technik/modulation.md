---
id: modulation
katalog: [T34-16, T34-27]
gegenstand: technik
thema: modulation
kernbegriffe: [Modulation, Träger, Amplitude, Frequenz, Phase, Demodulation, analog, digital]
quelle: Grundlagen der Nachrichtentechnik
status: entwurf
---
## Prüfungsantwort
**Modulation** heißt, einer hochfrequenten **Trägerschwingung** eine Nachricht (Sprache, Daten) **aufzuprägen**,
indem man eine ihrer Eigenschaften verändert: die **Amplitude** (AM, SSB), die **Frequenz** (FM) oder die
**Phase** (PM). Der Empfänger gewinnt die Nachricht durch **Demodulation** zurück.
**Analog** heißt: Das Signal kann jeden Wert annehmen (z. B. Sprache bei FM). **Digital** heißt: Es werden nur
wenige feste Zustände übertragen, die Bits darstellen (z. B. DMR, FT8, Packet Radio).

::bild modulation-zeit | Dieselbe Nachricht (oben) auf zwei Arten aufgeprägt: bei AM in der Höhe, bei FM in der Dichte der Schwingungen.

## Wozu?
Sprache selbst lässt sich nicht abstrahlen – Antennen für Tonfrequenzen müssten kilometerlang sein, und alle
Sender lägen auf denselben Frequenzen. Erst die Modulation auf verschiedene Träger macht Funk möglich.
Die Betriebsart am Funkgerät (FM, USB, LSB, CW, DMR) ist nichts anderes als die Wahl der Modulation.

## Hintergrund
Auch **CW** (Telegraphie) ist eine Modulation: Der Träger wird im Rhythmus der Morsezeichen ein- und ausgeschaltet
– die einfachste digitale Modulation. Digitale Verfahren haben den Vorteil, dass Fehler erkannt und korrigiert
werden können (CRC, FEC); dafür klingen sie bei schwachem Signal nicht langsam schlechter, sondern brechen
plötzlich ab.
