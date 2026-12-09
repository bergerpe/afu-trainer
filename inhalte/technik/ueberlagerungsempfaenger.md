---
id: ueberlagerungsempfaenger
katalog: [T34-14, T34-15]
gegenstand: technik
thema: sender-empfaenger
kernbegriffe: [Superhet, Mischer, Oszillator, Zwischenfrequenz, feste Frequenz, ZF-Filter, Trennschärfe, Spiegelfrequenz]
quelle: Grundlagen der Empfängertechnik
status: entwurf
---
## Prüfungsantwort T34-14
Beim **Überlagerungsempfänger** (Superhet) wird das Empfangssignal in einem **Mischer** mit der Frequenz eines
abstimmbaren **Oszillators** gemischt. Dabei entsteht eine **Zwischenfrequenz (ZF)**, die **immer gleich** ist – egal
welche Station eingestellt ist; abgestimmt wird über den Oszillator.
Auf der festen ZF arbeiten **hochwertige Filter** und Verstärker – das bringt **Trennschärfe** und **Empfindlichkeit**.
Danach folgen **Demodulator** und **NF-Verstärker**.

::bild superhet | Abgestimmt wird am Oszillator – die ZF bleibt immer 10,7 MHz, deshalb können dort feste, gute Filter sitzen.

## Prüfungsantwort T34-15
Die **Zwischenfrequenz (ZF)** ist die **feste Frequenz**, auf die ein Überlagerungsempfänger jedes Empfangssignal
**umsetzt** – meist als **Differenz** von Empfangs- und Oszillatorfrequenz. Weil sie fest ist, kann man dort **gute,
schmale Filter** und Verstärker einsetzen.
Beispiel: Empfang **145,500 MHz**, Oszillator **134,800 MHz** → ZF = **10,7 MHz**. Übliche ZF-Werte: 455 kHz, 9 MHz,
10,7 MHz.

## Wozu? T34-14
Fast **jedes Funkgerät** ist ein Superhet. Wer das Prinzip versteht, versteht auch die Knöpfe am Gerät: Filter,
Bandbreite, ZF-Shift.

## Hintergrund T34-14
Der Superhet wurde **1918** von Edwin Armstrong erfunden. Vorher musste man bei jedem Senderwechsel mehrere Kreise
gleichzeitig abstimmen. Beim Superhet stimmt man nur den **Oszillator** ab; der Rest des Empfängers arbeitet immer auf
derselben Frequenz.

Heute werden viele Empfänger als **SDR** (Software Defined Radio) gebaut. Das Signal wird früh digitalisiert und im
Computer weiterverarbeitet. Auch dort wird das Signal gemischt und gefiltert, nur eben rechnerisch. Das Prinzip
bleibt dasselbe.
::bild superhet | Abgestimmt wird am Oszillator – die ZF bleibt immer 10,7 MHz, deshalb können dort feste, gute Filter sitzen.

## Wozu? T34-15
Die Bandbreite der **ZF-Filter** bestimmt, wie nahe zwei Stationen nebeneinander liegen dürfen. Darum kann man bei
manchen Geräten schmale Filter für CW zuschalten.

## Hintergrund T34-15
Ein Mischer erzeugt **Summe und Differenz** der beiden Frequenzen. Leider gibt es eine zweite Empfangsfrequenz, die
ebenfalls die ZF ergibt: die **Spiegelfrequenz**, im Beispiel 134,800 − 10,7 = 124,1 MHz. Dort liegt Flugfunk.

Die **Vorselektion** vor dem Mischer muss die Spiegelfrequenz unterdrücken. Je höher die ZF, desto weiter liegt sie weg
und desto leichter geht das. Eine niedrige ZF erlaubt dagegen schmalere Filter. Darum haben viele Geräte zwei
ZF-Stufen (**Doppelsuper**): eine hohe gegen die Spiegelfrequenz, eine niedrige für die Trennschärfe.

## Quiz
- Woran wird ein Überlagerungsempfänger abgestimmt?
  - [x] am Oszillator
  - [ ] am ZF-Filter
  - [ ] am Lautsprecher
  - [ ] am NF-Verstärker
- Empfang 145,500 MHz, Oszillator 134,800 MHz. Wie hoch ist die ZF?
  - [x] 10,7 MHz
  - [ ] 280,3 MHz
  - [ ] 145,5 MHz
  - [ ] 9 MHz
- Warum arbeitet man mit einer festen Zwischenfrequenz?
  - [x] Auf ihr können feste, gute Filter für Trennschärfe sitzen.
  - [ ] Sie spart Strom.
  - [ ] Sie verhindert den Dopplereffekt.
  - [ ] Sie erhöht die Sendeleistung.
- In welcher Baugruppe entsteht die Zwischenfrequenz?
  - [x] im Mischer
  - [ ] im Demodulator
  - [ ] im NF-Verstärker
  - [ ] im Netzteil
