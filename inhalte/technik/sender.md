---
id: sender
katalog: [T34-11]
gegenstand: technik
thema: sender-empfaenger
kernbegriffe: [Oszillator, Modulator, Verstärker, Endstufe, Tiefpassfilter, Antenne, Mikrofon]
quelle: Grundlagen der Sendertechnik
status: entwurf
---
## Prüfungsantwort
Prinzipieller Aufbau eines Senders:
**Oszillator** (erzeugt die Trägerfrequenz) → **Modulator** (prägt das NF-Signal vom **Mikrofon** auf) → gegebenenfalls
**Mischer** auf die Sendefrequenz → **Treiber- und Endstufe** (verstärken auf die Sendeleistung) →
**Filter (Tiefpass)** (unterdrückt Oberwellen und Nebenaussendungen) → **Antenne**.

::bild sender | Der Weg vom Mikrofon zur Antenne. Den Tiefpass nach der Endstufe hat jeder Sender.

## Wozu?
Wer die Stufen kennt, versteht die Bedienelemente: Mikrofonverstärkung (Modulator), Leistungsregler (Endstufe),
und warum ein fehlendes oder defektes Filter andere Funkdienste stören kann.

## Hintergrund
Moderne Geräte erzeugen das Signal meist digital (DSP) und mischen es dann auf die Sendefrequenz; die Endstufe
und das Filter danach gibt es aber in jedem Sender. Das Filter ist Pflicht: Jede Endstufe erzeugt **Oberwellen**
(Vielfache der Sendefrequenz) – ohne Tiefpass würde ein 2-m-Sender auch auf 290 und 435 MHz senden.
## Quiz
- Welche Baugruppe erzeugt im Sender die Trägerfrequenz?
  - [x] der Oszillator
  - [ ] der Modulator
  - [ ] die Endstufe
  - [ ] der Tiefpass
- Wozu dient der Tiefpass nach der Endstufe?
  - [x] Er unterdrückt Oberwellen und Nebenaussendungen.
  - [ ] Er erhöht die Sendeleistung.
  - [ ] Er filtert die Sprache.
  - [ ] Er stellt die Frequenz ein.
- Was macht der Modulator?
  - [x] Er prägt das NF-Signal der Trägerschwingung auf.
  - [ ] Er verstärkt auf die Sendeleistung.
  - [ ] Er erzeugt die Netzspannung.
  - [ ] Er misst das SWR.
