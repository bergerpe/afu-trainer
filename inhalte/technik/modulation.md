---
id: modulation
katalog: [T34-16, T34-27]
gegenstand: technik
thema: modulation
kernbegriffe: [Modulation, Träger, Amplitude, Frequenz, Phase, Demodulation, analog, digital]
quelle: Grundlagen der Nachrichtentechnik
status: entwurf
---
## Prüfungsantwort T34-16
**Modulation** heißt, einer hochfrequenten **Trägerschwingung** eine Nachricht (Sprache, Daten) **aufzuprägen**, indem
man eine ihrer Eigenschaften verändert:
- die **Amplitude** – AM, SSB,
- die **Frequenz** – FM,
- die **Phase** – PM.

Erst so kann die Nachricht per Funk übertragen werden. Der Empfänger gewinnt sie durch **Demodulation** zurück.

::bild modulation-zeit | Dieselbe Nachricht (oben) auf zwei Arten aufgeprägt: bei AM in der Höhe, bei FM in der Dichte der Schwingungen.

## Prüfungsantwort T34-27
- **Analog**: Das Signal kann **jeden beliebigen Wert** innerhalb eines Bereichs annehmen und ändert sich stetig –
  z. B. Sprache bei FM oder SSB.
- **Digital**: Es werden nur **wenige feste Zustände** übertragen, die **Bits** (0 und 1) darstellen – z. B. DMR, FT8,
  Packet Radio. Digitale Signale lassen sich **fehlerfrei** wiederherstellen, solange die Zustände noch unterscheidbar
  sind, und mit **Fehlerkorrektur** schützen.

## Wozu?
Sprache selbst lässt sich nicht abstrahlen – Antennen für Tonfrequenzen müssten kilometerlang sein, und alle
Sender lägen auf denselben Frequenzen. Erst die Modulation auf verschiedene Träger macht Funk möglich.
Die Betriebsart am Funkgerät (FM, USB, LSB, CW, DMR) ist nichts anderes als die Wahl der Modulation.

## Hintergrund
Auch **CW** (Telegraphie) ist eine Modulation: Der Träger wird im Rhythmus der Morsezeichen ein- und ausgeschaltet
– die einfachste digitale Modulation. Digitale Verfahren haben den Vorteil, dass Fehler erkannt und korrigiert
werden können (CRC, FEC); dafür klingen sie bei schwachem Signal nicht langsam schlechter, sondern brechen
plötzlich ab.
## Quiz
- Was wird bei FM verändert?
  - [x] die Frequenz des Trägers
  - [ ] die Amplitude des Trägers
  - [ ] die Polarisation
  - [ ] die Länge der Antenne
- Was wird bei AM verändert?
  - [x] die Amplitude des Trägers
  - [ ] die Frequenz des Trägers
  - [ ] die Phase des Trägers
  - [ ] die Bandbreite des Empfängers
- Welche Betriebsart ist digital?
  - [x] FT8
  - [ ] FM-Sprechfunk
  - [ ] SSB
  - [ ] AM
- Wie heißt das Zurückgewinnen der Nachricht im Empfänger?
  - [x] Demodulation
  - [ ] Transformation
  - [ ] Modulation
  - [ ] Oszillation
