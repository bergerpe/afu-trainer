---
id: bandgrenzen
katalog: [B3-09, B14-52]
gegenstand: betrieb
thema: vorschriften
kernbegriffe: [gesamte belegte Bandbreite im Band, Frequenztoleranz, Seitenband, LSB unten, USB oben, angezeigte Frequenz ist der Träger, Sicherheitsabstand]
quelle: AFV § 10 Abs. 3
status: entwurf
---
## Prüfungsantwort
Die **gesamte belegte Bandbreite** der Aussendung muss **innerhalb des Bandes** liegen – **einschließlich der
Frequenztoleranz** des Senders. Man darf also **nicht mit der angezeigten Frequenz** bis an die Grenze, sondern nur so
weit, dass auch das **Seitenband** noch im Band bleibt.
Beispiele:
- **LSB** an der **unteren** Grenze 3500 kHz: Das Signal liegt **unterhalb** der Anzeige (rund 3 kHz) – also **nicht
  unter etwa 3503 kHz** einstellen.
- **USB** an der **oberen** Grenze 29,7 MHz: Das Signal liegt **oberhalb** der Anzeige – nicht über etwa **29,697 MHz**.
- **FM** auf 2 m: halbe Kanalbandbreite Abstand zur Grenze.

::bild bandgrenze-lsb | Bei LSB liegt das Signal unter der angezeigten Frequenz – an der unteren Bandgrenze also Abstand halten.

## Wozu?
Die Anzeige zeigt die Trägerfrequenz, nicht die Breite deines Signals. Wer auf 3500,0 kHz in LSB spricht, sendet
fast vollständig außerhalb des Bandes.

## Hintergrund
Zur Bandbreite kommen Ungenauigkeiten des Oszillators und Ablesefehler – ein Sicherheitsabstand von einigen kHz ist
üblich. Die IARU-Bandpläne sehen an den Bandgrenzen ohnehin meist CW- oder Bakenbereiche vor.
