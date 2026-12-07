---
id: am
katalog: [T34-17]
gegenstand: technik
thema: modulation
kernbegriffe: [Amplitudenmodulation, Träger, zwei Seitenbänder, Modulationsgrad, Bandbreite doppelte NF, Übermodulation]
quelle: Grundlagen der Nachrichtentechnik
status: entwurf
---
## Prüfungsantwort
Bei der **Amplitudenmodulation (AM)** ändert sich die **Amplitude** des Trägers im Takt der Nachricht; die Frequenz
bleibt gleich. Kenngrößen:
- **Modulationsgrad** m (0–100 %): wie stark die Amplitude schwankt. Über 100 % → **Übermodulation**, Verzerrungen
  und Störungen auf Nachbarfrequenzen.
- Das Spektrum besteht aus **Träger** und **zwei Seitenbändern** (oberes und unteres).
- **Bandbreite** = **2 × höchste NF-Frequenz** (Sprache bis 3 kHz → 6 kHz).

## Wozu?
AM ist das älteste Sprechfunkverfahren (Mittelwellenrundfunk, Flugfunk). Im Amateurfunk ist es selten geworden,
aber es ist die Grundlage für SSB – und die Rechnung „Bandbreite = doppelte NF“ wird gern gefragt.

## Hintergrund
AM verschwendet Leistung: Der Träger enthält bei 100 % Modulation **zwei Drittel** der Sendeleistung, trägt aber
**keine Information**; beide Seitenbänder enthalten dieselbe Information. Lässt man Träger und ein Seitenband weg,
erhält man **SSB** – mit halber Bandbreite und viel besserer Leistungsausnutzung.
AM ist außerdem störanfällig, weil Störungen (Zündfunken, Gewitter) ebenfalls die Amplitude verändern.

::bild spektrum-am-ssb | Oben AM mit Träger und zwei Seitenbändern, unten SSB: nur ein Seitenband, weniger als die halbe Bandbreite.

## Quiz
- Welche Bandbreite hat ein AM-Signal mit Sprache bis 3 kHz?
  - [x] 6 kHz
  - [ ] 3 kHz
  - [ ] 2,7 kHz
  - [ ] 12 kHz
  > Bandbreite = 2 × höchste NF-Frequenz.
- Woraus besteht das Spektrum eines AM-Signals?
  - [x] aus dem Träger und zwei Seitenbändern
  - [ ] nur aus einem Seitenband
  - [ ] nur aus dem Träger
  - [ ] aus vielen Trägern im Abstand des Hubs
- Was passiert bei einem Modulationsgrad über 100 %?
  - [x] Übermodulation mit Verzerrungen und Störungen auf Nachbarfrequenzen
  - [ ] Die Reichweite verdoppelt sich.
  - [ ] Der Träger verschwindet sauber.
  - [ ] Nichts – mehr Modulation ist immer besser.
