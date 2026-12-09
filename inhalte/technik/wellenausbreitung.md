---
id: wellenausbreitung
katalog: [T34-50, T34-51, T34-52]
gegenstand: technik
thema: ausbreitung
kernbegriffe: [elektrisches und magnetisches Feld, Lichtgeschwindigkeit, Feldstärke in V/m, nimmt mit Entfernung ab, Freiraumausbreitung, quasioptisch, Abschattung, Reflexion, Beugung, Mehrwegeempfang]
quelle: Grundlagen der Wellenausbreitung
status: entwurf
---
## Prüfungsantwort T34-50
- **Abstrahlung**: Eine Antenne, durch die hochfrequenter Strom fließt, erzeugt ein **elektromagnetisches Feld** –
  **elektrisches und magnetisches Feld** stehen **senkrecht aufeinander** und zur Ausbreitungsrichtung. Es löst sich
  von der Antenne und breitet sich mit **Lichtgeschwindigkeit** (300 000 km/s) aus.
- **Feldstärke**: die Stärke des Feldes an einem Ort, angegeben in **V/m** (elektrisch) bzw. **A/m** (magnetisch). Sie
  **nimmt mit der Entfernung ab** – im Freiraum **umgekehrt proportional** zur Entfernung.

::bild em-welle | E- und H-Feld schwingen gleichzeitig, senkrecht zueinander und zur Ausbreitungsrichtung.

## Prüfungsantwort T34-51
**Freiraumausbreitung** ist die Ausbreitung **ohne Hindernisse und ohne Einfluss der Erde** – geradlinig wie Licht,
etwa zu einem Satelliten. Die Leistung verteilt sich auf eine immer größere **Kugelfläche**:
- **doppelte Entfernung** → **¼ der Leistungsdichte** (−6 dB), die Feldstärke halbiert sich.

## Prüfungsantwort T34-52
UKW breitet sich **quasioptisch** aus – nötig ist annähernd **Sichtverbindung**. Hindernisse wie Berge und Gebäude
- **schatten ab** (Funkschatten hinter dem Hindernis),
- **reflektieren** die Wellen – dadurch **Mehrwegeempfang** und schnelles Schwanken („**Flattern**“, Mobilbetrieb),
- **beugen** die Wellen an Kanten etwas um das Hindernis herum (Kantenbeugung),
- **dämpfen** (Bewuchs, Gebäude) – umso stärker, je höher die Frequenz: 70 cm stärker als 2 m.

## Wozu? T34-50
Funkwellen sind **dasselbe wie Licht**, nur mit größerer Wellenlänge. Wer das versteht, versteht auch, warum UKW sich
fast wie Licht verhält und warum Antennen so groß sind wie die Welle.

## Hintergrund T34-50
Die elektromagnetischen Wellen hat **Heinrich Hertz** 1886 erstmals nachgewiesen. Sie waren schon von James Clerk
Maxwell vorhergesagt worden. Nach Hertz ist die Einheit der Frequenz benannt.

Die **Wellenlänge** ergibt sich aus Lichtgeschwindigkeit geteilt durch Frequenz: λ = 300 / f (λ in m, f in MHz). Auf
145 MHz sind das rund 2 m, auf 435 MHz rund 70 cm. Daher kommen die Bandnamen. Eine Antenne arbeitet am besten, wenn
sie etwa so groß ist wie die halbe oder viertel Wellenlänge.
::bild em-welle | E- und H-Feld schwingen gleichzeitig, senkrecht zueinander und zur Ausbreitungsrichtung.

## Wozu? T34-51
Die Freiraumausbreitung ist die Grundlage für jede **Reichweitenrechnung**, etwa zu Satelliten oder für die Frage,
wie viel ein Signal auf dem Weg verliert.

## Hintergrund T34-51
Die Leistung verteilt sich auf eine Kugelfläche, die mit dem **Quadrat** der Entfernung wächst. Doppelte Entfernung
heißt also ein Viertel der Leistung. Darum braucht man nicht viel Leistung für große Entfernungen: Wer die Entfernung
verzehnfacht, verliert 20 dB. Das sind gut drei S-Stufen.

Der **Mond** ist rund 384 000 km entfernt, der Weg hin und zurück fast 770 000 km. Dazu kommt, dass der Mond nur einen
kleinen Teil der Energie zurückwirft. Darum sind EME-Signale so schwach.

## Wozu? T34-52
Darum steht ein UKW-Relais auf einem **Berg**, und darum hilft auf 2 m ein Standortwechsel oft mehr als mehr Leistung.

## Hintergrund T34-52
Beim **Mobilbetrieb** in der Stadt hört man das typische **Flattern**: Das Signal kommt auf mehreren Wegen über
Hauswände an. Bei jeder Bewegung des Autos ändern sich die Wege, und die Signale löschen sich teilweise aus. Wenn man
stehen bleibt, verschwindet der Effekt oft.

Auch **hinter** einem Berg ist das Signal nicht ganz weg: An der Bergkante wird die Welle etwas gebeugt
(**Kantenbeugung**). Darum kann man manchmal eine Station hinter einem Bergrücken hören, auch ohne Sicht. Wald und
nasse Blätter dämpfen dagegen besonders auf 70 cm stark.

## Quiz
- Wie schnell breiten sich elektromagnetische Wellen im freien Raum aus?
  - [x] mit Lichtgeschwindigkeit, etwa 300 000 km/s
  - [ ] mit Schallgeschwindigkeit
  - [ ] etwa 3000 km/s
  - [ ] je nach Frequenz unterschiedlich schnell
- Wie ändert sich die Leistungsdichte im Freiraum bei doppelter Entfernung?
  - [x] Sie sinkt auf ein Viertel (−6 dB).
  - [ ] Sie halbiert sich (−3 dB).
  - [ ] Sie bleibt gleich.
  - [ ] Sie sinkt auf ein Zehntel (−10 dB).
- In welcher Einheit wird die elektrische Feldstärke angegeben?
  - [x] V/m
  - [ ] W/m
  - [ ] Ω/m
  - [ ] dB/m
- Was verursacht das „Flattern“ beim UKW-Mobilbetrieb?
  - [x] Reflexionen an Hindernissen – Mehrwegeempfang
  - [ ] die Ionosphäre
  - [ ] ein zu hohes SWR
  - [ ] der Squelch
