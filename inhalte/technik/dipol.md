---
id: dipol
katalog: [T34-32, T34-45]
gegenstand: technik
thema: antennen
kernbegriffe: [Halbwellendipol, Länge λ/2, Fußpunktwiderstand etwa 73 Ohm, Richtwirkung Achterform, Gewinn, Polarisation, Resonanzfrequenz, SWR-Minimum, Dipmeter]
quelle: Grundlagen der Antennentechnik
status: entwurf
---
## Prüfungsantwort T34-32
Der **Halbwellendipol** ist ein in der Mitte gespeister Leiter von etwa **λ/2** Länge. Kenngrößen einer Antenne:
- **Resonanzfrequenz** – hängt von der **Länge** ab,
- **Fußpunktwiderstand** – beim Dipol etwa **73 Ω** (im freien Raum),
- **Richtcharakteristik** – beim Dipol eine **Acht**: größte Abstrahlung **quer zum Draht**, keine in Drahtrichtung,
- **Gewinn** – der Dipol ist die Bezugsantenne: **0 dBd = 2,15 dBi**,
- **Polarisation** – waagrecht montiert **horizontal**, senkrecht **vertikal**,
- **Bandbreite** – der Frequenzbereich mit brauchbarem SWR.

## Prüfungsantwort T34-45
- Mit einem **SWR-Meter**: Man misst das SWR bei mehreren Frequenzen – die Frequenz mit dem **kleinsten SWR** ist die
  Resonanzfrequenz.
- Mit einem **Antennenanalysator**: Er zeigt direkt, wo der **Blindanteil null** und das SWR minimal ist.
- Mit einem **Dipmeter**, das man lose an die Antenne koppelt: Bei Resonanz zeigt es einen **Dip**.

Ist die Resonanz zu tief, ist die Antenne **zu lang** (kürzen); ist sie zu hoch, ist sie **zu kurz**.

## Wozu? T34-32
Der Dipol ist die einfachste gute Antenne und die **Bezugsgröße** für alle anderen. „7 dBd“ bei einer Yagi heißt: 7 dB
mehr als ein Dipol in Hauptrichtung.

## Hintergrund T34-32
Im Dipol schwingt der Strom hin und her wie Wasser in einer Wanne: In der **Mitte** ist der Strom am größten und die
Spannung am kleinsten, an den **Enden** ist es umgekehrt. Darum speist man ihn in der Mitte, wo der Widerstand mit
rund 73 Ω gut zu einem 50-Ω-Kabel passt.

Die Angabe **dBi** bezieht sich auf einen gedachten **Kugelstrahler**, der in alle Richtungen gleich strahlt. Ihn gibt es
in Wirklichkeit nicht. Ein Dipol hat 2,15 dBi. Wer Antennen vergleicht, muss also darauf achten, ob dBd oder dBi
angegeben ist; Werbeangaben nutzen gern die größere Zahl.
::bild dipol | In der Mitte großer Strom und kleine Spannung (73 Ω), an den Enden umgekehrt. Abgestrahlt wird quer zum Draht.

## Wozu? T34-45
Eine Antenne arbeitet am besten bei **Resonanz**. Wenn du eine Antenne selbst baust, musst du sie auf die gewünschte
Frequenz abstimmen.

## Hintergrund T34-45
Faustformel für die Länge eines Dipols: **λ/2 in Metern ≈ 142,5 / f in MHz**. Darin ist eine Verkürzung von etwa 5 %
enthalten, die durch die Drahtdicke und die Enden entsteht. Für 3,7 MHz ergibt das rund 38,5 m, für 145 MHz knapp
1 m.

Man schneidet den Draht zunächst etwas **länger** und kürzt dann schrittweise. Abschneiden geht leicht, Verlängern
nicht. Ein **Antennenanalysator** ist dafür das bequemste Werkzeug: Er zeigt die Resonanz sofort auf einem Display,
ohne dass man senden muss.
::foto antennenanalysator | Ein Antennenanalysator misst das SWR ohne zu senden – hier 1,42 auf 14,070 MHz.

## Merkhilfe
**Lang = tief**: Längere Antenne, niedrigere Resonanzfrequenz.

## Quiz
- Wie lang ist ein Halbwellendipol?
  - [x] etwa λ/2
  - [ ] etwa λ/4
  - [ ] etwa λ
  - [ ] etwa 2 λ
- Welchen Fußpunktwiderstand hat ein Halbwellendipol im freien Raum etwa?
  - [x] 73 Ω
  - [ ] 50 Ω
  - [ ] 300 Ω
  - [ ] 600 Ω
- In welche Richtung strahlt ein Dipol am stärksten?
  - [x] quer zum Draht
  - [ ] in Drahtrichtung
  - [ ] senkrecht nach oben
  - [ ] gleichmäßig in alle Richtungen
- Wie viel dBi entsprechen 0 dBd?
  - [x] 2,15 dBi
  - [ ] 0 dBi
  - [ ] 3 dBi
  - [ ] 6 dBi
- Die Resonanzfrequenz deines Dipols liegt zu tief. Was tust du?
  - [x] die Antenne kürzen
  - [ ] die Antenne verlängern
  - [ ] ein längeres Koaxkabel nehmen
  - [ ] die Leistung erhöhen
