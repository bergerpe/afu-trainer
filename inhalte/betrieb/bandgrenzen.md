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

## Wozu?
Die Anzeige zeigt die Trägerfrequenz, nicht die Breite deines Signals. Wer auf 3500,0 kHz in LSB spricht, sendet
fast vollständig außerhalb des Bandes.

## Hintergrund
Zur Bandbreite kommen Ungenauigkeiten des Oszillators und Ablesefehler – ein Sicherheitsabstand von einigen kHz ist
üblich. Die IARU-Bandpläne sehen an den Bandgrenzen ohnehin meist CW- oder Bakenbereiche vor.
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
