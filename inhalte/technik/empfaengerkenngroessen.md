---
id: empfaengerkenngroessen
katalog: [T34-25, T34-26]
gegenstand: technik
thema: empfaenger
kernbegriffe: [Empfindlichkeit, Eigenrauschen, Rauschzahl, Signal-Rausch-Verhältnis, S/N in dB, Mischprodukte, Spiegelfrequenz, Intermodulation]
quelle: Grundlagen der Empfängertechnik
status: entwurf
---
## Prüfungsantwort T34-25
- **Empfindlichkeit**: das **schwächste Signal**, das der Empfänger noch **verständlich** aufnimmt (z. B. 0,2 µV für eine
  bestimmte Signalqualität).
- **Eigenrauschen**: das Rauschen, das der Empfänger **selbst erzeugt**, angegeben als **Rauschzahl**. Es **begrenzt
  die Empfindlichkeit** – schwächere Signale gehen im Rauschen unter.
- **Empfangsmischprodukte**: **unerwünschte Signale**, die durch Mischung im Empfänger entstehen – etwa Empfang auf
  der **Spiegelfrequenz** oder **Intermodulation** durch starke Nachbarsignale.

## Prüfungsantwort T34-26
Das **S/N-Verhältnis** (Signal-Rausch-Verhältnis, Signal to Noise) gibt an, **wie viel stärker das Nutzsignal als das
Rauschen** ist – meist in **dB**. Je größer, desto **besser verständlich** ist das Signal; bei **0 dB** sind Signal und
Rauschen gleich stark. Beispiel: S/N = 10 dB heißt, die Signalleistung ist zehnmal so groß wie die Rauschleistung.

## Wozu? T34-25
Diese Kenngrößen stehen in jedem **Datenblatt** eines Funkgeräts. Wer sie versteht, kann Geräte vergleichen und weiß,
worauf es auf Kurzwelle und auf UKW ankommt.

## Hintergrund T34-25
Ein Empfänger kann nie besser sein als das **Rauschen, das von außen** kommt. Auf Kurzwelle ist das atmosphärische und
von Menschen gemachte Rauschen so stark, dass die Empfindlichkeit kaum eine Rolle spielt. Dort zählt die
**Großsignalfestigkeit**: Starke Stationen dürfen keine Mischprodukte erzeugen.

Auf **UKW** ist das äußere Rauschen viel kleiner. Dort lohnt sich ein rauscharmer Empfänger. Die **Spiegelfrequenz**
entsteht beim Überlagerungsempfänger: Ein Signal im Abstand der doppelten Zwischenfrequenz wird mit empfangen, wenn
der Empfänger es nicht ausfiltert.

## Wozu? T34-26
Mehr Verstärkung allein macht ein schwaches Signal **nicht verständlicher**. Sie verstärkt das Rauschen mit. Es zählt
das S/N. Darum sitzt ein rauscharmer Vorverstärker möglichst nahe an der Antenne.

## Hintergrund T34-26
Das S/N wird in **dB** angegeben, weil Leistungen sehr verschieden sein können. 10 dB heißt zehnfache, 20 dB
hundertfache, 3 dB doppelte Leistung. Sprache ist ab etwa 10 dB gut verständlich, Telegrafie schon bei 0 dB und
weniger.

Digitale Verfahren wie **FT8** dekodieren Signale bei **−20 dB** S/N, also deutlich unter dem Rauschen in einer
Bandbreite von 2,5 kHz. Möglich ist das, weil sie sehr langsam senden und eine sehr schmale Bandbreite nutzen. Darum
gelingen mit FT8 auch Verbindungen, die man mit dem Ohr gar nicht hört.

## Quiz
- Was gibt das S/N-Verhältnis an?
  - [x] wie viel stärker das Nutzsignal als das Rauschen ist
  - [ ] das Verhältnis von Sende- zu Empfangsfrequenz
  - [ ] wie viele Stationen empfangen werden
  - [ ] das Stehwellenverhältnis
- Was begrenzt die Empfindlichkeit eines Empfängers?
  - [x] sein Eigenrauschen
  - [ ] die Lautstärke des Lautsprechers
  - [ ] die Länge des Netzkabels
  - [ ] die Sendeleistung der eigenen Station
- Was ist ein typisches Empfangsmischprodukt?
  - [x] Empfang auf der Spiegelfrequenz
  - [ ] Fading
  - [ ] der Dopplereffekt
  - [ ] eine Oberwelle des eigenen Senders
