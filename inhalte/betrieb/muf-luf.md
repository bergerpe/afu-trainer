---
id: muf-luf
katalog: [B14-10, B14-11, B14-17]
gegenstand: betrieb
thema: ausbreitung
kernbegriffe: [kritische Frequenz, senkrecht reflektiert, MUF höchste brauchbare Frequenz, LUF niedrigste brauchbare Frequenz, Betrieb knapp unter der MUF, Sprungdistanz, Sprunganzahl]
quelle: Grundlagen der Wellenausbreitung
status: entwurf
---
## Prüfungsantwort B14-10
Die **kritische Frequenz** ist die **höchste Frequenz**, die bei **senkrechter** Abstrahlung noch von der Ionosphäre
zurückkommt. Betrieblich zeigt sie, welche Bänder **Nahverbindungen** über die Raumwelle erlauben: Liegt sie z. B. über
**7 MHz**, sind auf **40 m** auch Verbindungen über kurze Entfernung (ohne tote Zone) möglich; liegt sie darunter,
entsteht eine **tote Zone**. Für schrägen Einfall ist die nutzbare Frequenz höher (MUF).

## Prüfungsantwort B14-11
- **MUF** (Maximum Usable Frequency): die **höchste brauchbare Frequenz** für eine bestimmte **Strecke** und **Zeit**;
  darüber geht die Welle durch die Ionosphäre hindurch.
- **LUF** (Lowest Usable Frequency): die **niedrigste brauchbare Frequenz**; darunter ist die **Dämpfung**
  (D-Schicht) zu groß.
- **Betrieblich**: Man wählt ein Band **zwischen LUF und MUF**, am besten **knapp unter der MUF** – dort ist die
  Dämpfung am geringsten.

::bild muf-luf | Das Fenster zwischen LUF und MUF wandert mit Tageszeit, Jahreszeit und Sonnenaktivität.

## Prüfungsantwort B14-17
Die größte Reichweite auf Kurzwelle hängt ab von
- der **Höhe der reflektierenden Schicht** – ein Sprung über die **F2-Schicht** reicht bis etwa **4000 km**,
- dem **Abstrahlwinkel** der Antenne – flach abgestrahlt geht weiter,
- der **Zahl der Sprünge** – jeder kostet Dämpfung,
- der **Frequenz** im Verhältnis zu **MUF und LUF**,
- **Sendeleistung**, **Antennengewinn** und **Störpegel** beim Empfänger.

## Wozu? B14-10
Die kritische Frequenz zeigt, ob du deine **Nachbarn** auf Kurzwelle erreichen kannst. Für Notfunk und Runden im
Inland auf 80 m und 40 m ist sie entscheidend.

## Hintergrund B14-10
Die kritische Frequenz wird mit einer **Ionosonde** gemessen: Sie sendet senkrecht nach oben und misst, welche
Frequenzen zurückkommen. Messwerte vieler Stationen weltweit sind im Internet abrufbar, oft als **foF2**.

Verbindungen auf kurze Entfernung mit steiler Abstrahlung heißen **NVIS** (Near Vertical Incidence Skywave). Sie
funktionieren nur unterhalb der kritischen Frequenz, meist auf 80 m oder 40 m. Damit überbrückt man Täler und Berge
ohne Relais. Das ist im alpinen Notfunk besonders wertvoll. Die Antenne hängt dafür niedrig, damit sie steil nach oben
strahlt.

## Wozu? B14-11
Liegt die MUF nach Nordamerika heute bei 18 MHz, ist 10 m für diese Strecke tot und 17 m das beste Band.
Ausbreitungsvorhersagen geben genau diese Werte an.

## Hintergrund B14-11
Zwischen LUF und MUF liegt das „**Fenster**“ der nutzbaren Frequenzen. Tagsüber steigen beide, nachts sinken sie.
Wenn die LUF über die MUF steigt, etwa bei einem Mögel-Dellinger-Effekt, ist die Kurzwelle vollständig tot.

Die LUF hängt auch von **dir** ab: Mit mehr Leistung, einer besseren Antenne oder einer schmalbandigen Sendeart wie
CW kommst du auch bei höherer Dämpfung noch durch. Die MUF dagegen gibt die Ionosphäre vor. Die beste Frequenz liegt
meist bei etwa 85 % der MUF (FOT, optimale Arbeitsfrequenz).
::bild muf-luf | Das Fenster zwischen LUF und MUF wandert mit Tageszeit, Jahreszeit und Sonnenaktivität.

## Wozu? B14-17
Wenn du eine **weit entfernte** Station erreichen willst, hilft es zu wissen, woran es scheitern kann: Frequenz,
Antenne, Zahl der Sprünge oder Störungen am Empfangsort.

## Hintergrund B14-17
Ein Sprung über die **F2-Schicht** reicht bis etwa **4000 km**, über die E-Schicht nur bis etwa **2000 km**. Für eine
Verbindung nach Australien braucht es also mehrere Sprünge. Jeder Sprung kostet Signal, besonders durch die D-Schicht
am Tag.

Der **Abstrahlwinkel** ist entscheidend: Eine Antenne, die flach abstrahlt, schafft weite Sprünge. Ein horizontaler
Dipol strahlt umso flacher, je **höher** er hängt; für DX sollte er mindestens eine halbe Wellenlänge hoch hängen.
Manchmal geht die Verbindung auch den **langen Weg** um die Erde herum, über die Nachtseite oder entlang der Grey-Line.

## Merkhilfe
**M**UF = **M**aximum, **L**UF = **L**owest – arbeite **knapp unter dem Deckel**.

## Quiz
- Was bedeutet MUF?
  - [x] höchste brauchbare Frequenz für eine Strecke
  - [ ] niedrigste brauchbare Frequenz
  - [ ] mittlere Übertragungsfrequenz
  - [ ] maximale Unterdrückung der Frequenz
- Was geschieht unterhalb der LUF?
  - [x] Die Dämpfung in der Ionosphäre ist zu groß.
  - [ ] Die Welle geht durch die Ionosphäre hindurch.
  - [ ] Die Welle wird besonders gut reflektiert.
  - [ ] Es entsteht eine Überreichweite.
- Wo arbeitet man am besten?
  - [x] knapp unter der MUF
  - [ ] knapp über der MUF
  - [ ] genau auf der LUF
  - [ ] unter der LUF
- Wie weit reicht ein Sprung über die F2-Schicht etwa?
  - [x] bis etwa 4000 km
  - [ ] bis etwa 400 km
  - [ ] bis etwa 40 000 km
  - [ ] bis etwa 40 km
- Was ist die kritische Frequenz?
  - [x] die höchste Frequenz, die bei senkrechter Abstrahlung noch zurückkommt
  - [ ] die Frequenz, bei der ein Sender überhitzt
  - [ ] die niedrigste Frequenz eines Bandes
  - [ ] die Frequenz mit dem stärksten Fading
