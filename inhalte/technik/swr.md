---
id: swr
katalog: [T34-31, T34-46]
gegenstand: technik
thema: antennen
kernbegriffe: [Stehwellenverhältnis, Fehlanpassung, reflektierte Leistung, 1:1, SWR-Meter, zwischen Sender und Antenne]
quelle: Grundlagen der Antennentechnik
status: entwurf
---
## Prüfungsantwort T34-31
Das **Stehwellenverhältnis (SWR)** zeigt, wie gut die Antenne an Kabel und Sender **angepasst** ist. Bei
**Fehlanpassung** wird ein Teil der Leistung an der Antenne **reflektiert** und läuft zum Sender zurück.
**Auswirkungen** eines hohen SWR:
- **weniger abgestrahlte Leistung**,
- **zusätzliche Verluste** im Kabel (Erwärmung),
- moderne Sender **regeln ihre Leistung zurück**, ältere können **Schaden nehmen**,
- höhere Spannungen auf dem Kabel; mögliche Störungen (Mantelwellen, HF im Shack).

Ideal ist **1:1**; bis etwa **1:1,5** gilt als gut, ab etwa **1:3** wird es problematisch.

## Prüfungsantwort T34-46
Ein **SWR-Meter** misst die **hinlaufende und die rücklaufende Leistung** auf der Speiseleitung und zeigt daraus das
**Stehwellenverhältnis** an.
**Wo**: **zwischen Sender** (bzw. Antennentuner) **und Antennenkabel**.
**Wie**: Auf der gewünschten Frequenz mit **wenig Leistung** senden (auf einer freien Frequenz, mit Rufzeichen), ggf.
erst auf „vorwärts“ kalibrieren, dann das SWR ablesen. Man verwendet es zum **Prüfen** der Antenne, zum **Abgleichen**
(Resonanz finden, Länge anpassen) und zum Einstellen eines **Antennentuners**.

::bild swr | Das SWR-Meter kommt zwischen Sender und Kabel. Je mehr zurückläuft, desto höher das SWR.

## Wozu?
Bevor du eine neue Antenne benutzt oder auf ein anderes Band wechselst, prüfst du das SWR – kurz mit kleiner
Leistung senden und ablesen. Ein plötzlich schlechtes SWR verrät einen Kabelbruch, Wasser im Stecker oder eine
verbogene Antenne.

## Hintergrund
Sender, Kabel und Antenne sind auf **50 Ω** ausgelegt. Hat die Antenne auf der Sendefrequenz eine andere Impedanz,
etwa weil sie nicht in Resonanz ist, entsteht eine Reflexion. Zahlen zum Merken: Bei SWR 1:2 werden rund **11 %**,
bei 1:3 rund **25 %** der Leistung reflektiert.
Ein **Antennentuner** kann die Fehlanpassung für den Sender ausgleichen – die Antenne selbst wird dadurch aber
nicht besser.

## Merkhilfe
**SWR 1:1 – alles geht raus.** Je größer die zweite Zahl, desto mehr kommt zurück.

## Quiz
- Welches SWR ist ideal?
  - [x] 1:1
  - [ ] 1:3
  - [ ] 0:1
  - [ ] 3:1
- Wo wird ein SWR-Meter eingeschleift?
  - [x] zwischen Sender und Antennenkabel
  - [ ] zwischen Netzteil und Sender
  - [ ] zwischen Mikrofon und Sender
  - [ ] an der Antennenspitze
- Was misst ein SWR-Meter?
  - [x] hinlaufende und rücklaufende Leistung
  - [ ] die Frequenz des Senders
  - [ ] die Netzspannung
  - [ ] die Feldstärke beim Empfänger
- Was passiert bei einem sehr hohen SWR?
  - [x] Ein Teil der Leistung wird reflektiert; der Sender regelt zurück oder kann Schaden nehmen.
  - [ ] Die Antenne strahlt mehr Leistung ab.
  - [ ] Der Empfang wird empfindlicher.
  - [ ] Die Frequenz verschiebt sich nach oben.

## Zu prüfen
- Grenzwerte „bis 1:1,5 gut, ab 1:3 problematisch“ als Faustregel so in Ordnung?
