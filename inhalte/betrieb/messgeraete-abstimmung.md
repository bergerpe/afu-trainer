---
id: messgeraete-abstimmung
katalog: [B14-48, B14-49, B3-38]
gegenstand: betrieb
thema: vorschriften
kernbegriffe: [selbstgebaute oder veränderte Geräte, Frequenzmesseinrichtung, Strom- und Spannungsmessgerät über 50 V, Leistungsmesser bei möglicher Überschreitung, strahlungsfreie Kunstantenne, Dummy Load, mit der zulässigen Leistung belastbar]
quelle: AFV § 13 und § 14; TKG 2021 § 179
status: entwurf
---
## Prüfungsantwort B14-48
Vorgeschrieben sind (AFV § 13):
- bei **selbstgebauten oder veränderten** Sende- oder Empfangsanlagen eine Einrichtung zur **Feststellung der Sende-
  und Empfangsfrequenz** (damit die Bandgrenzen eingehalten werden),
- bei solchen Anlagen mit **Spannungen über 50 V** ein **Strom- und Spannungsmessgerät**,
- wenn ein Sender **mehr Leistung** liefern kann, als die **Leistungsstufe** erlaubt, während des Betriebs ständig ein
  **Leistungsmessgerät**.

## Prüfungsantwort B14-49
Ein abstimmbarer Sender oder Leistungsverstärker ist mit einer **strahlungsfreien Kunstantenne** (Dummy Load)
abzustimmen – **nicht über die Antenne**. Die Kunstantenne muss die **Sendeleistung der eigenen Leistungsstufe**
aushalten. Dabei die **zulässige Leistung** nicht überschreiten, die Endstufe **nicht übersteuern** und auf saubere
Aussendung (keine Oberwellen, kein Splatter) achten.

## Prüfungsantwort B3-38
1. Statt der Antenne eine **strahlungsfreie Kunstantenne** (Dummy Load) anschließen, die die Leistung der eigenen
   Leistungsstufe aushält.
2. Nach **Herstellerangabe** abstimmen und dabei **Ausgangsleistung** (bzw. Anodenstrom) am Messgerät beobachten.
3. **Nicht übersteuern** und die **zulässige Leistung** (Stufe A: 100 W) nicht überschreiten.
4. Erst dann wieder auf die Antenne umschalten.

## Wozu? B14-48
Mit unveränderten Fertiggeräten bist du von den meisten Pflichten befreit. Sobald du **selbst baust** oder eine
Endstufe betreibst, die mehr kann als erlaubt, brauchst du Messgeräte.

## Hintergrund B14-48
Die Regeln haben einen Zweck: Wer seine **Frequenz** nicht genau kennt, sendet womöglich außerhalb des Bands. Wer
seine **Leistung** nicht misst, überschreitet die Leistungsstufe. Und über **50 V** wird Spannung für Menschen
gefährlich, etwa bei Röhrenendstufen mit Anodenspannungen von über 1000 V.

Fertige Transceiver zeigen Frequenz und Leistung selbst an. Ein **Stehwellen- und Leistungsmessgerät** zwischen
Gerät und Antenne gehört aber in fast jede Station. Es zeigt auch, ob die Antenne gut angepasst ist.

## Wozu? B14-49
Endstufen, vor allem mit **Röhren**, muss man für jedes Band abstimmen. Wer dabei über die Antenne sendet, stört alle
anderen auf der Frequenz.

## Hintergrund B14-49
Eine **Kunstantenne** (Dummy Load) ist ein Widerstand von 50 Ω, der die Sendeleistung in **Wärme** umsetzt. Für die
Endstufe sieht sie aus wie eine perfekt angepasste Antenne, strahlt aber fast nichts ab. Große Modelle sind in Öl
gekühlt.

Eine **übersteuerte** Endstufe arbeitet nicht mehr linear. Sie erzeugt **Oberwellen** und **Splatter**, die
Nachbarfrequenzen und andere Funkdienste stören. Bei SSB hilft eine saubere **ALC**-Einstellung am Transceiver, die
Endstufe nicht zu überfahren.

## Wozu? B3-38
Auch mit Klasse 3 kannst du eine **Endstufe** für 2 m oder 70 cm betreiben. Wenn sie abstimmbar ist, musst du das
Abstimmen beherrschen, ohne andere zu stören und ohne deine Leistungsstufe zu überschreiten.

## Hintergrund B3-38
Bei **Röhrenendstufen** stellt man mit zwei Drehkondensatoren ab: **Tune** (Abstimmung des Schwingkreises) und
**Load** (Ankopplung an die Last). Man sucht die maximale Leistung bei zulässigem Anodenstrom. Halbleiterendstufen
sind meist breitbandig und müssen nicht abgestimmt werden.

Für Klasse 3 gilt Leistungsstufe A mit **100 W**. Kann die Endstufe mehr, brauchst du während des Betriebs ständig
ein **Leistungsmessgerät**. Achte auch darauf, dass die Kunstantenne für 2 m oder 70 cm geeignet ist: Billige
Modelle sind oft nur für Kurzwelle gebaut.

## Quiz
- Womit stimmt man einen Leistungsverstärker ab?
  - [x] mit einer strahlungsfreien Kunstantenne
  - [ ] über die Antenne auf einer freien Frequenz
  - [ ] über ein Relais
  - [ ] mit einem Kopfhörer
- Wann braucht eine Amateurfunkstelle ständig ein Leistungsmessgerät?
  - [x] wenn der Sender mehr Leistung liefern kann, als die Leistungsstufe erlaubt
  - [ ] immer bei Kurzwelle
  - [ ] nur bei Contests
  - [ ] nie
- Ab welcher Spannung braucht eine selbstgebaute Anlage ein Strom- und Spannungsmessgerät?
  - [x] über 50 V
  - [ ] über 12 V
  - [ ] über 230 V
  - [ ] über 1000 V
