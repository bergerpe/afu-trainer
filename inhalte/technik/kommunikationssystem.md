---
id: kommunikationssystem
katalog: [T34-09]
gegenstand: technik
thema: sender-empfaenger
kernbegriffe: [Quelle, Sender, Übertragungsweg, Empfänger, Senke, Störungen, Modulation]
quelle: Grundlagen der Nachrichtentechnik
status: entwurf
---
## Prüfungsantwort
Ein **Kommunikationssystem** besteht aus:
**Nachrichtenquelle** (z. B. Sprache) → **Sender** (wandelt die Nachricht in ein elektrisches Signal und
**moduliert** damit eine Trägerschwingung) → **Übertragungsweg** (die Funkstrecke, auf der **Störungen** und
Dämpfung dazukommen) → **Empfänger** (filtert, verstärkt, **demoduliert**) → **Nachrichtensenke** (z. B. das Ohr).

::bild kommunikation | Auf der Funkstrecke kommen Störungen und Dämpfung dazu – dagegen helfen gute Antennen und Empfänger.

## Wozu?
Dieses Schema hilft bei jeder Fehlersuche: Liegt das Problem beim Sender, auf dem Weg (Ausbreitung, Störungen)
oder beim Empfänger? Und es erklärt, warum ein Rapport wie „59“ etwas über die ganze Kette aussagt.

## Hintergrund
Das Modell geht auf Claude Shannon (1948) zurück. Wichtig ist die Rolle der Störungen: Sie kommen auf dem
Übertragungsweg hinzu und lassen sich danach nicht mehr vollständig entfernen. Deshalb zählt am Empfänger das
Verhältnis von Signal zu Rauschen (S/N) – mehr Verstärkung allein hilft nicht.
