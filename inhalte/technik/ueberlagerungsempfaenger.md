---
id: ueberlagerungsempfaenger
katalog: [T34-14, T34-15]
gegenstand: technik
thema: sender-empfaenger
kernbegriffe: [Superhet, Mischer, Oszillator, Zwischenfrequenz, feste Frequenz, ZF-Filter, Trennschärfe, Spiegelfrequenz]
quelle: Grundlagen der Empfängertechnik
status: entwurf
---
## Prüfungsantwort
Beim **Überlagerungsempfänger (Superhet)** wird das Empfangssignal in einem **Mischer** mit der Frequenz eines
**Oszillators** gemischt. Dabei entsteht eine **Zwischenfrequenz (ZF)**, die immer **gleich** ist, egal welche
Station man eingestellt hat – abgestimmt wird über den Oszillator.
Auf der festen ZF können **hochwertige Filter** und Verstärker arbeiten; das bringt **Trennschärfe** und
**Empfindlichkeit**. Danach folgen Demodulator und NF-Verstärker.
Beispiel: Empfang 145,500 MHz, Oszillator 134,800 MHz → ZF = Differenz = **10,7 MHz**.

::bild superhet | Abgestimmt wird am Oszillator – die ZF bleibt immer 10,7 MHz, deshalb können dort feste, gute Filter sitzen.

## Wozu?
Fast jedes Funkgerät ist ein Superhet. Die Bandbreite der ZF-Filter bestimmt, wie nahe zwei Stationen
nebeneinander liegen dürfen – deshalb kann man bei manchen Geräten schmale Filter für CW zuschalten.

## Hintergrund
Ein Mischer erzeugt Summe und Differenz der beiden Frequenzen. Leider gibt es eine zweite Empfangsfrequenz, die
ebenfalls die ZF ergibt – die **Spiegelfrequenz**, im Beispiel 134,800 − 10,7 = 124,1 MHz (Flugfunk!). Die
**Vorselektion** vor dem Mischer muss sie unterdrücken. Je höher die ZF, desto weiter liegt die Spiegelfrequenz weg
und desto leichter geht das; deshalb haben viele Geräte zwei ZF-Stufen (Doppelsuper).
