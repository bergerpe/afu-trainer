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

## Wozu? T34-16
Sprache selbst lässt sich nicht abstrahlen: Antennen für Tonfrequenzen müssten kilometerlang sein, und alle Sender
lägen auf denselben Frequenzen. Erst die Modulation auf verschiedene **Träger** macht Funk möglich.

## Hintergrund T34-16
Die Betriebsart am Funkgerät (FM, USB, LSB, CW, DMR) ist nichts anderes als die Wahl der **Modulation**. Jede hat
Stärken: **AM** ist einfach, **SSB** spart Bandbreite und Leistung, **FM** klingt rauschfrei, solange das Signal stark
genug ist.

Auch **CW** (Telegrafie) ist eine Modulation: Der Träger wird im Rhythmus der Morsezeichen ein- und ausgeschaltet.
Das ist die einfachste Form der Amplitudenmodulation und zugleich ein frühes digitales Verfahren: Träger an oder aus.
::bild modulation-zeit | Dieselbe Nachricht (oben) auf zwei Arten aufgeprägt: bei AM in der Höhe, bei FM in der Dichte der Schwingungen.

## Wozu? T34-27
Im Amateurfunk triffst du **beide Welten**: analoges FM und SSB, digitales DMR, D-STAR und FT8. Wer den Unterschied
versteht, versteht auch, warum digitale Verfahren bei schwachen Signalen plötzlich abbrechen.

## Hintergrund T34-27
Ein analoges Signal wird bei Störungen **allmählich schlechter**: Es rauscht und knackt, bleibt aber oft verständlich.
Ein digitales Signal bleibt **perfekt**, solange die Bits erkannt werden. Dann bricht es plötzlich ab (Klippeneffekt).

Digitale Verfahren können Fehler erkennen (**Prüfsumme**, CRC) und sogar korrigieren (**Vorwärtsfehlerkorrektur**,
FEC). Dafür werden zusätzliche Bits mitgesendet. Bei digitaler Sprache wie DMR wird die Stimme außerdem stark
komprimiert. Darum klingt sie etwas „blechern“.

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
