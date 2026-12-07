---
id: strahlungsleistung
katalog: [T34-29]
gegenstand: technik
thema: antennen
kernbegriffe: [Strahlungsleistung, ERP, EIRP, Senderleistung, Kabeldämpfung, Antennengewinn, dBd, dBi]
quelle: Grundlagen der Antennentechnik
status: entwurf
---
## Prüfungsantwort
Die **Strahlungsleistung** ist die Leistung, die eine Antenne in Hauptstrahlrichtung **effektiv** abstrahlt.
Sie ergibt sich aus **Senderleistung − Kabeldämpfung + Antennengewinn** (in dB gerechnet).
Beispiel: Sender **10 W**, Kabel **−3 dB**, Antenne **+10 dB** → insgesamt **+7 dB** → 10 W · 5 = **50 W**.
Bezieht sich der Gewinn auf den Dipol (**dBd**), spricht man von **ERP**; bezogen auf den isotropen Strahler (**dBi**)
von **EIRP**.

## Wozu?
Die Strahlungsleistung entscheidet über Reichweite – und über die Sicherheit: Für den Personenschutz
(Abstand zu Antennen) zählt nicht die Senderleistung, sondern was die Antenne tatsächlich abstrahlt.

## Hintergrund
Eine Antenne **erzeugt keine Leistung**. „Gewinn“ bedeutet, dass sie die Leistung in eine Richtung bündelt, die dann
in anderen Richtungen fehlt – wie der Reflektor einer Taschenlampe. Das Kabel dagegen verliert Leistung als Wärme.

::bild strahlungsleistung | Die Antenne erzeugt keine Leistung – sie bündelt sie. Die Balken sind maßstäblich.

Rechenweg: −3 dB + 10 dB = 7 dB = 3 dB + 3 dB + 1 dB ≈ 2 · 2 · 1,25 = 5. Der Dipol hat gegenüber dem isotropen
Strahler 2,15 dB Gewinn; deshalb ist EIRP = ERP + 2,15 dB.

## Merkhilfe
„**Sender minus Kabel plus Antenne**“ – erst in dB rechnen, dann zurück in Watt.

## Quiz
- Sender 10 W, Kabel −3 dB, Antenne +10 dB. Wie groß ist die Strahlungsleistung?
  - [x] 50 W
  - [ ] 17 W
  - [ ] 100 W
  - [ ] 5 W
  > −3 dB + 10 dB = +7 dB, das ist Faktor 5.
- Sender 100 W, Kabel −3 dB, Antenne 0 dBd. Wie groß ist die ERP?
  - [x] 50 W
  - [ ] 100 W
  - [ ] 97 W
  - [ ] 200 W
- Worauf bezieht sich die ERP?
  - [x] auf den Halbwellendipol (dBd)
  - [ ] auf den isotropen Strahler (dBi)
  - [ ] auf die Netzleistung
  - [ ] auf die Empfangsleistung

## Zu prüfen
- Erwarten Prüfer ERP/EIRP-Unterscheidung schon für Klasse 3/4, oder nur die Rechnung?
