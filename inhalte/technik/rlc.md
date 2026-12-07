---
id: rlc
katalog: [T34-06]
gegenstand: technik
thema: bauteile
kernbegriffe: [Widerstand, Ohm, frequenzunabhängig, Spule, Henry, Kondensator, Farad, Blindwiderstand, Frequenz]
quelle: Grundlagen der Elektrotechnik
status: entwurf
---
## Prüfungsantwort
- **Ohmscher Widerstand** (Einheit **Ohm**): begrenzt den Strom, wandelt Energie in **Wärme** um; sein Wert ist
  **unabhängig von der Frequenz**.
- **Induktivität / Spule** (Einheit **Henry**): speichert Energie im **Magnetfeld**. Für **Gleichstrom** ist sie fast
  ein Kurzschluss; ihr **Blindwiderstand steigt mit der Frequenz** (X_L = 2πfL) – Hochfrequenz wird gesperrt.
- **Kapazität / Kondensator** (Einheit **Farad**): speichert Energie im **elektrischen Feld**. **Gleichstrom** wird
  **gesperrt**; ihr **Blindwiderstand sinkt mit der Frequenz** (X_C = 1/(2πfC)) – Hochfrequenz wird durchgelassen.

::bild blindwiderstand | R bleibt gleich, die Spule sperrt mit steigender Frequenz immer mehr, der Kondensator immer weniger.

## Wozu?
Aus diesen drei Bauteilen bestehen Filter, Schwingkreise, Antennenanpassungen und Weichen. Wer weiß, dass die
Spule Hochfrequenz sperrt und der Kondensator sie durchlässt, versteht fast jede Funkschaltung im Prinzip.

## Hintergrund
Spule und Kondensator verbrauchen (ideal) keine Leistung – sie nehmen Energie auf und geben sie wieder ab. Deshalb
„Blind“widerstand. Schaltet man beide zusammen, pendelt die Energie zwischen Magnetfeld und elektrischem Feld hin
und her: ein **Schwingkreis**, der bei seiner **Resonanzfrequenz** f = 1/(2π√(LC)) besonders stark reagiert.

## Merkhilfe
**Spule** sperrt **Hochfrequenz**, **Kondensator** sperrt **Gleichstrom**.
## Quiz
- Wie ändert sich der Blindwiderstand einer Spule mit steigender Frequenz?
  - [x] Er steigt.
  - [ ] Er sinkt.
  - [ ] Er bleibt gleich.
  - [ ] Er wird null.
- Wie ändert sich der Blindwiderstand eines Kondensators mit steigender Frequenz?
  - [x] Er sinkt.
  - [ ] Er steigt.
  - [ ] Er bleibt gleich.
  - [ ] Er wird unendlich.
- Welches Bauteil sperrt Gleichstrom?
  - [x] der Kondensator
  - [ ] die Spule
  - [ ] der Widerstand
  - [ ] ein Draht
- In welcher Einheit wird die Induktivität angegeben?
  - [x] Henry
  - [ ] Farad
  - [ ] Ohm
  - [ ] Hertz
