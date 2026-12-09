---
id: lesbarkeit
katalog: [B14-68]
gegenstand: betrieb
thema: betriebstechnik
kernbegriffe: [schwaches Signal, Rauschen, Fading, QRM, QRN, Übermodulation, Splatter, Brumm, falsche Frequenz, Empfängerübersteuerung, schlechtes Mikrofon, zu schnelles Sprechen]
quelle: Betriebstechnik
status: entwurf
---
## Prüfungsantwort
Die **Lesbarkeit** verschlechtert sich durch:
- **Ausbreitung**: zu **schwaches** Signal, **Fading** (QSB), **Rauschen**
- **Störungen**: **QRM** (andere Stationen, Geräte), **QRN** (atmosphärisch, Gewitter)
- **Sender**: **Übermodulation**/Splatter, **Brumm**, schlechtes oder falsch eingestelltes **Mikrofon**, zu viel
  **Kompression**, **Frequenzabweichung** (SSB nicht genau abgestimmt), zu geringer **FM-Hub**
- **Empfänger**: falsche **Abstimmung**, falsches **Seitenband**, **Übersteuerung** durch starke Nachbarsignale,
  zu breites oder zu schmales Filter
- **Bediener**: zu **schnelles** oder undeutliches Sprechen, Nebengeräusche

## Wozu?
Der R-Wert im RST-Rapport sagt der Gegenstation genau das. Wer die Ursachen kennt, kann gezielt helfen: „Dein Signal
ist laut, aber verzerrt – nimm bitte die Mikrofonverstärkung zurück.“

## Hintergrund
Viele Probleme lassen sich **am Empfänger** lösen: Filter verengen, Rauschunterdrückung einschalten, mit dem
Abschwächer eine Übersteuerung beseitigen, die Antenne drehen. Bei SSB macht schon eine Verstimmung von 100 Hz die
Stimme komisch hoch oder tief.

**Am Sender** hilft es, die eigene Aussendung über einen zweiten Empfänger oder ein Web-SDR im Internet anzuhören. Dann
hört man selbst, wie man klingt. Häufige Fehler sind zu viel Mikrofonverstärkung, ein zu stark eingestellter
Kompressor und Brumm durch Masseschleifen, etwa beim Computer-Interface.

## Quiz
- Was bedeutet QRN?
  - [x] atmosphärische Störungen, z. B. durch Gewitter
  - [ ] Störungen durch andere Stationen
  - [ ] Schwund
  - [ ] Verminderung der Sendeleistung
- Welche Ursache auf der Senderseite verschlechtert die Lesbarkeit?
  - [x] Übermodulation
  - [ ] eine gute Antenne
  - [ ] eine niedrige Bandbreite des Empfängers der Gegenstation
  - [ ] ein ruhiger Raum
- Was bedeutet QRM?
  - [x] Störungen durch andere Stationen oder Geräte
  - [ ] atmosphärische Störungen
  - [ ] Ihre Zeichen schwanken
  - [ ] meine Station ist betriebsbereit
