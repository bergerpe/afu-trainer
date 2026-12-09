---
id: bandgrenzen
katalog: [B3-09, B14-52]
gegenstand: betrieb
thema: vorschriften
kernbegriffe: [gesamte belegte Bandbreite im Band, Frequenztoleranz, Seitenband, LSB unten, USB oben, angezeigte Frequenz ist der Träger, Sicherheitsabstand]
quelle: AFV § 10 Abs. 3
status: entwurf
---
## Prüfungsantwort B3-09
Nur so nahe, dass die **gesamte belegte Bandbreite** der Aussendung – **einschließlich der Frequenztoleranz** des
Geräts – noch **im Band** liegt. Die angezeigte Frequenz ist nicht der Rand des Signals:
- **FM** belegt je nach Hub etwa **±6 kHz** (Hub 3 kHz) bis **±8 kHz** (Hub 5 kHz) um die angezeigte Frequenz,
- **SSB** liegt auf einer Seite: **USB** bis etwa **3 kHz über**, **LSB** bis etwa **3 kHz unter** der Anzeige.

Diesen Abstand plus Toleranz muss man zur Bandgrenze (z. B. 144 und 146 MHz) einhalten.

## Prüfungsantwort B14-52
Die **gesamte belegte Bandbreite** muss **innerhalb des Bandes** liegen – **einschließlich der Frequenztoleranz** des
Senders. Man darf also **nicht mit der angezeigten Frequenz** bis an die Grenze, sondern nur so weit, dass auch das
**Seitenband** noch im Band bleibt.
- **LSB** an der **unteren** Grenze 3500 kHz: Das Signal liegt **unterhalb** der Anzeige (rund 3 kHz) – also **nicht
  unter etwa 3503 kHz** einstellen.
- **USB** an der **oberen** Grenze 29,7 MHz: Das Signal liegt **oberhalb** der Anzeige – nicht über etwa **29,697 MHz**.
- **FM**: halbe Kanalbandbreite Abstand.

::bild bandgrenze-lsb | Bei LSB liegt das Signal unter der angezeigten Frequenz – an der unteren Bandgrenze also Abstand halten.

## Wozu? B3-09
Auf 2 m sendest du meist in **FM**. Ein FM-Signal ist rund 12–16 kHz breit und liegt **zu beiden Seiten** der
angezeigten Frequenz. Wer auf 144,000 MHz einstellt, sendet zur Hälfte außerhalb des Bands.

## Hintergrund B3-09
Die angezeigte Frequenz ist nur die **Mitte** (bei FM) oder der unterdrückte **Träger** (bei SSB). Das Signal ist
immer breiter. Dazu kommt die **Frequenztoleranz**: Kein Oszillator ist perfekt, besonders ältere Geräte oder
Geräte bei Kälte driften.

In der Praxis ist das an den 2-m-Grenzen kein großes Problem: Nach dem IARU-Bandplan liegt FM-Betrieb weit weg von
144 und 146 MHz. An den Bandrändern liegen Satelliten- und CW-Bereiche. Wichtig wird die Regel, wenn du absichtlich nahe an
die Grenze gehst, etwa bei Satellitenbetrieb oder beim Testen.

## Wozu? B14-52
Auf Kurzwelle wird oft **direkt an der Bandgrenze** gearbeitet, etwa von DX-Stationen. Wer dort mit dem falschen
Seitenband sendet, liegt mit seinem Signal schon außerhalb des Bands.

## Hintergrund B14-52
Die Regel ist einfach: Die angezeigte Frequenz zeigt bei SSB den **unterdrückten Träger**. Bei **LSB** liegt das
Signal darunter, bei **USB** darüber. Unter 10 MHz ist LSB üblich, darüber USB. Darum ist an der **unteren**
Grenze von 80 m (3500 kHz) Vorsicht mit LSB geboten und an der **oberen** Grenze von 10 m (29,7 MHz) mit USB.

Zur Signalbreite kommen die Ungenauigkeit des Oszillators und **Ablesefehler**. Ein Sicherheitsabstand von einigen
kHz ist üblich. Die IARU-Bandpläne sehen an den unteren Bandgrenzen ohnehin meist CW-Bereiche vor. Auch CW braucht
etwas Abstand, aber nur wenige hundert Hertz.

## Quiz
- Du sendest LSB im 80-m-Band. Welche angezeigte Frequenz ist an der unteren Bandgrenze gerade noch erlaubt?
  - [x] etwa 3503 kHz
  - [ ] 3500 kHz
  - [ ] 3499 kHz
  - [ ] 3500,5 kHz
  > Bei LSB liegt das Signal rund 3 kHz unter der Anzeige.
- Was muss beim Senden an der Bandgrenze innerhalb des Bandes liegen?
  - [x] die gesamte belegte Bandbreite samt Frequenztoleranz
  - [ ] nur die angezeigte Frequenz
  - [ ] nur der Träger
  - [ ] die Hälfte der Bandbreite
- Auf welcher Seite der angezeigten Frequenz liegt ein USB-Signal?
  - [x] oberhalb
  - [ ] unterhalb
  - [ ] beidseitig
  - [ ] genau auf der Anzeige
