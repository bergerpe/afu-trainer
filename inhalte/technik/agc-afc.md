---
id: agc-afc
katalog: [T34-24]
gegenstand: technik
thema: empfaenger
kernbegriffe: [AGC, automatische Verstärkungsregelung, gleichbleibende Lautstärke, AFC, automatische Frequenznachführung]
quelle: Grundlagen der Empfängertechnik
status: entwurf
---
## Prüfungsantwort
- **AGC** (Automatic Gain Control, **automatische Verstärkungsregelung**): Der Empfänger regelt seine Verstärkung
  abhängig von der Signalstärke – **starke Signale werden weniger, schwache mehr verstärkt**. So bleibt die
  **Lautstärke annähernd gleich** und der Empfänger wird nicht übersteuert.
- **AFC** (Automatic Frequency Control, **automatische Frequenznachführung**): Der Oszillator wird automatisch
  **nachgestimmt**, damit das Signal trotz Frequenzabweichung (Drift, Doppler) richtig empfangen wird.

## Wozu?
Ohne AGC würdest du bei jeder Station am Lautstärkeregler drehen, und starke Stationen würden verzerren. Die
Regelspannung der AGC treibt übrigens auch das **S-Meter** an.

## Hintergrund
Bei SSB und CW stellt man oft die Regelzeit ein: „fast“ für CW, „slow“ für Sprache, damit die Lautstärke zwischen
den Silben nicht pumpt. Die AFC findet man vor allem bei FM-Empfängern; bei Satellitenbetrieb hilft sie gegen den
Dopplereffekt.

Eine zu starke AGC kann auch stören: Ein lautes Signal neben der gewünschten Station regelt den Empfänger herunter,
und die schwache Station verschwindet. Darum kann man die AGC bei vielen Geräten abschalten und die Verstärkung von
Hand mit dem HF-Regler einstellen. Erfahrene CW-Funker machen das bei schwachen Signalen gern.

## Merkhilfe
**G**ain = Verstärkung, **F**requency = Frequenz – beides **A**utomatisch **C**ontrolliert.
## Quiz
- Was macht die AGC eines Empfängers?
  - [x] Sie regelt die Verstärkung, sodass starke und schwache Signale ähnlich laut sind.
  - [ ] Sie stimmt die Frequenz automatisch nach.
  - [ ] Sie schaltet bei Rauschen stumm.
  - [ ] Sie erhöht die Sendeleistung bei schwachen Signalen.
- Wofür steht AFC?
  - [x] automatische Frequenznachführung
  - [ ] automatische Filterumschaltung
  - [ ] Antennen-Frequenz-Controller
  - [ ] automatische Fehlerkorrektur
