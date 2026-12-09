---
id: dopplershift
katalog: [T34-48, B3-14]
gegenstand: technik
thema: satellit
kernbegriffe: [Dopplereffekt, Frequenzverschiebung, Relativbewegung, Annäherung höher, Entfernung tiefer, Satellit, nachstimmen]
quelle: Grundlagen der Satellitenkommunikation
status: entwurf
---
## Prüfungsantwort T34-48
**Dopplershift** ist die **Frequenzverschiebung** durch die **Relativbewegung** zwischen Sender und Empfänger: Bei
**Annäherung** ist die empfangene Frequenz **höher**, bei **Entfernung tiefer**. Je schneller die Bewegung und je
höher die Frequenz, desto größer die Verschiebung.
Im Amateurfunk betrifft das vor allem **niedrig fliegende Satelliten** (z. B. ISS): auf 70 cm einige **kHz**.

::bild doppler | Bei Annäherung höher, bei Entfernung tiefer – am stärksten ändert sich die Frequenz, wenn der Satellit am höchsten steht.

## Prüfungsantwort B3-14
Die Frequenz **laufend nachstimmen**: Beim **Anflug** des Satelliten empfängt man ihn **höher** als die Nennfrequenz,
beim **Wegflug tiefer**. Man stimmt also während des Überflugs **nach unten** nach – am besten die **höhere Frequenz**
(meist der 70-cm-Downlink), weil sich der Doppler dort stärker auswirkt. Viele Programme erledigen das **automatisch**
per Computersteuerung.

::bild doppler | Bei Annäherung höher, bei Entfernung tiefer – am stärksten ändert sich die Frequenz, wenn der Satellit am höchsten steht.

## Wozu? T34-48
Wer über **Satelliten** funken will, muss den Dopplereffekt verstehen. Ohne ihn findet man das Signal nicht oder
verliert es während des Überflugs.

## Hintergrund T34-48
Wie die Sirene eines vorbeifahrenden Rettungswagens: Erst klingt sie höher, dann tiefer. Die Verschiebung wächst mit
der **Geschwindigkeit** und der **Frequenz**. Auf 70 cm ist sie dreimal so groß wie auf 2 m.

Die **ISS** fliegt mit rund 7,7 km/s. Auf 70 cm verschiebt das die Frequenz um bis zu rund **±10 kHz**. Am
schnellsten ändert sie sich, wenn der Satellit am höchsten steht. Der geostationäre Satellit **QO-100** steht still über
dem Äquator, dort gibt es fast keinen Doppler.
::bild doppler | Bei Annäherung höher, bei Entfernung tiefer – am stärksten ändert sich die Frequenz, wenn der Satellit am höchsten steht.

## Wozu? B3-14
Mit Klasse 3 kannst du über **Satelliten** und die **ISS** funken. Beim Überflug musst du nachstimmen, sonst verlierst
du das Signal nach wenigen Minuten.

## Hintergrund B3-14
Ein Überflug dauert meist nur **5 bis 15 Minuten**. In dieser Zeit wandert ein Signal auf 70 cm um rund ±10 kHz.
Programme wie **gpredict** oder Apps berechnen die Bahn und steuern das Funkgerät automatisch.

Bei **FM-Satelliten** speichert man sich oft fünf Kanäle mit verschiedenen Ablagen und schaltet während des Überflugs
weiter. Bei **SSB-Satelliten** stimmt man laufend nach. Gute Programme korrigieren Sende- und Empfangsfrequenz
gleichzeitig. So bleibt das eigene Signal im Downlink an derselben Stelle, und die Gesprächspartner verlieren sich nicht.

## Merkhilfe
Kommt er näher, wird er **heller** (höher).

## Quiz
- Wie verändert sich die Empfangsfrequenz, wenn ein Satellit auf dich zufliegt?
  - [x] Sie ist höher als die Sendefrequenz.
  - [ ] Sie ist tiefer als die Sendefrequenz.
  - [ ] Sie bleibt gleich.
  - [ ] Sie springt zwischen zwei Werten.
- Wo wirkt sich der Dopplereffekt stärker aus?
  - [x] auf der höheren Frequenz, z. B. 70 cm statt 2 m
  - [ ] auf der niedrigeren Frequenz
  - [ ] auf beiden gleich
  - [ ] nur auf Kurzwelle
- In welche Richtung stimmt man während eines Satellitenüberflugs den Empfang nach?
  - [x] nach unten – von höher zu tiefer
  - [ ] nach oben – von tiefer zu höher
  - [ ] gar nicht
  - [ ] immer abwechselnd
