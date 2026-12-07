---
id: fm
katalog: [T34-18]
gegenstand: technik
thema: modulation
kernbegriffe: [Frequenzmodulation, Frequenzhub, konstante Amplitude, Modulationsindex, Bandbreite, Carson, unempfindlich gegen Amplitudenstörungen]
quelle: Grundlagen der Nachrichtentechnik
status: entwurf
---
## Prüfungsantwort
Bei der **Frequenzmodulation (FM)** ändert sich die **Frequenz** des Trägers im Takt der Nachricht; die **Amplitude
bleibt konstant**. Kenngrößen:
- **Frequenzhub** Δf: wie weit die Frequenz maximal ausgelenkt wird (Lautstärke der NF); im Amateurfunk-Sprechfunk
  (Schmalband-FM) etwa **2,5–3 kHz**.
- **Modulationsindex** = Hub / NF-Frequenz.
- **Bandbreite** nach Carson: B ≈ **2 · (Δf + f_NF max)**, z. B. 2 · (3 + 3) kHz = **12 kHz**.
Vorteil: **unempfindlich gegen Amplitudenstörungen**, gute Tonqualität; Nachteil: größere Bandbreite.

## Wozu?
FM ist die Standardbetriebsart auf 2 m und 70 cm, für Relais und Handfunkgeräte. Deshalb liegen die Kanäle dort
im **12,5-kHz-Raster** – passend zur Bandbreite.

## Hintergrund
Weil die Information in der Frequenz steckt, kann der Empfänger die Amplitude einfach begrenzen und damit viele
Störungen abschneiden. FM zeigt den **Capture-Effekt**: Von zwei Stationen auf derselben Frequenz setzt sich die
stärkere fast vollständig durch – angenehm, solange man die stärkere hören will.
Lautstärke wird bei FM in **Hub** übersetzt, nicht in Leistung: Ein FM-Sender sendet immer mit voller Leistung.

::bild modulation-zeit | Bei FM bleibt die Höhe gleich – deshalb stören Amplitudenstörungen kaum.

## Quiz
- Was bleibt bei FM konstant?
  - [x] die Amplitude
  - [ ] die Frequenz
  - [ ] die Bandbreite null
  - [ ] gar nichts
- Wie groß ist die FM-Bandbreite nach Carson bei 3 kHz Hub und 3 kHz höchster NF?
  - [x] 12 kHz
  - [ ] 6 kHz
  - [ ] 3 kHz
  - [ ] 9 kHz
  > B ≈ 2 · (Hub + höchste NF-Frequenz).
- Was ist ein Vorteil von FM?
  - [x] Unempfindlichkeit gegen Amplitudenstörungen
  - [ ] die kleinste Bandbreite aller Sendearten
  - [ ] die größte Reichweite auf Kurzwelle
  - [ ] kein Träger nötig
- Was bestimmt den Frequenzhub bei FM?
  - [x] die Lautstärke (Amplitude) der NF
  - [ ] die Tonhöhe der NF allein
  - [ ] die Länge der Antenne
  - [ ] die Sendeleistung
