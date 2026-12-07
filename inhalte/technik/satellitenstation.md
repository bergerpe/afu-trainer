---
id: satellitenstation
katalog: [T34-49]
gegenstand: technik
thema: satellit
kernbegriffe: [Uplink, Downlink, getrennte Bänder, Vollduplex, Richtantennen, Rotor Azimut und Elevation, Vorverstärker, Bahnberechnung, Dopplerkorrektur]
quelle: Grundlagen der Satellitenkommunikation
status: entwurf
---
## Prüfungsantwort
Komponenten einer Satellitenstation:
- **Sender für den Uplink** und **Empfänger für den Downlink** – meist auf **verschiedenen Bändern**
  (z. B. 2 m hinauf, 70 cm hinunter), idealerweise **vollduplex** (gleichzeitig senden und hören)
- **Antennen**: Richtantennen (Yagis, Kreuzyagis für Zirkularpolarisation) oder Parabolspiegel
- **Rotor** für **Azimut und Elevation** (Richtung und Höhe)
- **rauscharmer Vorverstärker** an der Antenne
- **Computer mit Bahnberechnung** (Überflugzeiten, Antennensteuerung, **Dopplerkorrektur**)

## Wozu?
Satellitenfunk ist mit kleinen Mitteln möglich: Für FM-Satelliten reicht ein Handfunkgerät mit einer
Handyagi – sobald du weißt, wann der Satellit über den Horizont kommt.

## Hintergrund
Niedrig fliegende Satelliten (LEO) sind nur etwa 10–15 Minuten je Überflug sichtbar. Weil sie sich drehen, wechselt
die Polarisation ständig – deshalb zirkular polarisierte Antennen. Wer im Vollduplex seinen eigenen Downlink hört,
kann seine Frequenz und Aussteuerung kontrollieren.

::bild satellit | Uplink und Downlink liegen meist in verschiedenen Bändern – so kann man den eigenen Downlink mithören.

## Quiz
- Wozu braucht eine Satellitenstation einen Rotor für Azimut und Elevation?
  - [x] um die Antenne dem Satelliten in Richtung und Höhe nachzuführen
  - [ ] um den Dopplereffekt zu verhindern
  - [ ] um das SWR zu verbessern
  - [ ] um die Antenne bei Sturm einzufahren
- Was bedeutet Vollduplex im Satellitenbetrieb?
  - [x] gleichzeitig senden und den eigenen Downlink hören
  - [ ] auf zwei Satelliten gleichzeitig senden
  - [ ] mit doppelter Leistung senden
  - [ ] senden und empfangen auf derselben Frequenz
- Wo sitzt der rauscharme Vorverstärker am besten?
  - [x] direkt an der Antenne
  - [ ] im Funkgerät nach dem Demodulator
  - [ ] am Netzteil
  - [ ] im Computer
