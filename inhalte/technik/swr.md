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

## Wozu? T34-31
Ein hohes SWR zeigt, dass mit der **Antenne oder dem Kabel** etwas nicht stimmt. Wer die Auswirkungen kennt, weiß,
wann er handeln muss und wann ein leicht erhöhtes SWR harmlos ist.

## Hintergrund T34-31
Sender, Kabel und Antenne sind auf **50 Ω** ausgelegt. Hat die Antenne auf der Sendefrequenz eine andere Impedanz,
etwa weil sie nicht in Resonanz ist, entsteht eine Reflexion. Zahlen zum Merken: Bei SWR 1:2 werden rund **11 %**, bei
1:3 rund **25 %** der Leistung reflektiert.

Ein SWR von 1:2 ist also **kein Drama**: Fast 90 % der Leistung kommen an. Die reflektierte Leistung ist auch nicht
verloren. Sie wird an der Senderseite großteils wieder zurückgeworfen. Verluste entstehen vor allem im Kabel, besonders
bei langen oder dünnen Kabeln und auf UKW.

## Wozu? T34-46
Das SWR-Meter ist eines der **wichtigsten Messgeräte** in der Station. Bevor du eine neue Antenne benutzt oder auf ein
anderes Band wechselst, prüfst du das SWR.

## Hintergrund T34-46
Ein plötzlich schlechtes SWR verrät einen **Kabelbruch**, Wasser im Stecker oder eine verbogene Antenne. Darum lohnt
es sich, die normalen Werte der eigenen Antennen zu kennen. Viele moderne Transceiver haben ein SWR-Meter eingebaut.

Ein **Antennentuner** kann die Fehlanpassung für den Sender ausgleichen. Die Antenne selbst wird dadurch aber nicht
besser. Das SWR-Meter zwischen Tuner und Kabel zeigt weiterhin die Fehlanpassung der Antenne, eines zwischen Sender und
Tuner zeigt das SWR, das der Sender sieht.
::foto swr-meter | Zwei Stehwellenmessgeräte: Mit dem Schalter wählt man hin- oder rücklaufende Leistung (FWD/REF).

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
