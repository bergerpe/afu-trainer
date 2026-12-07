---
id: fehlanpassung
katalog: [T34-07]
gegenstand: technik
thema: antennen
kernbegriffe: [Anpassung, Impedanz, 50 Ω, Reflexion, Leistungsverlust, SWR]
quelle: Grundlagen der Hochfrequenztechnik
status: entwurf
---
## Prüfungsantwort
**Fehlanpassung** liegt vor, wenn die **Impedanzen** (Wechselstromwiderstände) von Quelle, Leitung und Last
**nicht übereinstimmen** – im Funk meist Sender, Koaxkabel und Antenne mit Nennwert **50 Ω**.
Folge: Ein Teil der Leistung wird **reflektiert** statt an die Antenne abgegeben; es entstehen stehende Wellen
(**SWR** größer als 1:1), zusätzliche Verluste, und der Sender regelt zurück oder kann Schaden nehmen.

::bild swr | Bei Fehlanpassung läuft Leistung zurück – das SWR-Meter zeigt, wie viel.

## Wozu?
Jede Antenne, jedes Kabel und jeder Stecker in deiner Station soll zu 50 Ω passen. Eine Fehlanpassung erkennst
du am SWR-Meter – sie ist der häufigste Grund, warum eine neue Antenne „nicht geht“.

## Hintergrund
Maximale Leistung wird übertragen, wenn der Lastwiderstand gleich dem Quellwiderstand ist
(**Leistungsanpassung**). Bei Hochfrequenz kommt die Leitung dazwischen: Sie hat einen eigenen
**Wellenwiderstand**, und nur wenn die Antenne genau diesen Wert hat, wird am Ende nichts zurückgeworfen.
Mit einem **Antennentuner** oder einem **Transformator/Balun** kann man Impedanzen aneinander anpassen.
