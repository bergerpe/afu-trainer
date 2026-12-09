---
id: packet-radio
katalog: [B3-31, B14-61, B14-62]
gegenstand: betrieb
thema: digital
kernbegriffe: [Datenübertragung in Paketen, AX.25, TNC, Adresse mit Rufzeichen, Prüfsumme, automatische Wiederholung, Mailbox, Digipeater, Netzknoten, APRS, Mailbox offen für alle]
quelle: AFV § 5 Abs. 5, § 20, § 25
status: entwurf
---
## Prüfungsantwort B3-31
**Packet Radio** ist digitale Datenübertragung per Funk: Die Daten werden in **Pakete** aufgeteilt, jedes mit
**Absender- und Zieladresse** (Rufzeichen) und einer **Prüfsumme** (Protokoll **AX.25**). Fehlerhafte Pakete werden
**automatisch wiederholt**, bis sie richtig ankommen.
**Betriebsverfahren**: Mit einem **TNC** oder Soundkarten-Modem am Funkgerät verbindet man sich mit einer
Gegenstation, einem **Digipeater** oder einer **Mailbox**; das Rufzeichen steht im **Adressfeld**.

## Prüfungsantwort B14-61
**Packet Radio**: digitale Datenübertragung in **Paketen** mit **Absender- und Zieladresse** (Rufzeichen) und
**Prüfsumme** nach dem Protokoll **AX.25**. Fehlerhafte Pakete werden **automatisch wiederholt**.
**Betriebsverfahren**: Gerät mit **TNC** oder Soundkarten-Modem; man baut eine **Verbindung** (Connect) zur
Gegenstation auf – direkt oder über **Digipeater** und **Netzknoten**. Das Rufzeichen steht im **Adressfeld**; ist es
nicht das zugeteilte Rufzeichen, muss dieses im Text **am Beginn, vor dem Ende und alle zehn Minuten** stehen.

## Prüfungsantwort B14-62
- **Mailbox**: speichert Nachrichten und gibt sie **zeitversetzt** wieder – eine Zusatzfunktion einer **Relais- oder
  Klubfunkstelle**. Sie darf **nicht auf einen bestimmten Personenkreis beschränkt** werden; erste Inbetriebnahme und
  Stilllegung sind der Funküberwachung **schriftlich anzuzeigen**.
- **Digipeater**: eine Station, die Pakete **empfängt und weitersendet**; Rufzeichen mit **X** und **R**, z. B.
  OE2XZR.
- **Netzknoten**: verbinden Digipeater untereinander zu einem **Netz** und leiten Verbindungen weiter.

**Betrieblich**: Inhalte wie im übrigen Amateurfunk – **offen** und ohne wirtschaftlichen Zweck; Mailboxen sind für
alle zugänglich.

## Wozu? B3-31
Packet Radio war das „Internet der Funkamateure“. Heute lebt das Prinzip in **APRS** weiter: Auf 144,800 MHz senden
Fahrzeuge, Wanderer und Wetterstationen ihre Position, die du auf einer Karte sehen kannst.

## Hintergrund B3-31
Packet Radio entstand in den **1980er-Jahren**. Das Protokoll **AX.25** ist eine Anpassung eines damaligen
Computerprotokolls (X.25) an den Funk; statt Netzadressen dienen **Rufzeichen** als Adressen.

Die **Prüfsumme** ist der Schlüssel: Der Empfänger rechnet sie selbst nach. Stimmt sie nicht, wird das Paket verworfen
und neu angefordert. Darum kommen die Daten fehlerfrei an, auch wenn der Funkkanal gestört ist. Früher brauchte man
ein eigenes Gerät (TNC), heute genügt oft die Soundkarte des Computers.
::bild paket | Die Prüfsumme verrät Übertragungsfehler – das Paket wird dann neu gesendet.

## Wozu? B14-61
Mit Packet Radio und seinen Nachfolgern kannst du Daten übertragen, wenn kein Internet zur Verfügung steht – etwa im
**Notfunk** für Listen, Lagemeldungen oder E-Mails über Funk.

## Hintergrund B14-61
Weil alle Stationen auf **einer Frequenz** senden, hört jede vorher, ob der Kanal frei ist (**CSMA**). Mehrere
Verbindungen teilen sich so eine Frequenz – aber je mehr Stationen, desto langsamer.

Bei Packet Radio steht das Rufzeichen im **Adressfeld** jedes Pakets. Damit ist die Kennungspflicht automatisch
erfüllt. Ist das Betriebsrufzeichen ein anderes (z. B. mit Zusatz), muss das zugeteilte Rufzeichen im Text vorkommen.
Nachfolger wie **Winlink** oder **VARA** übertragen über Kurzwelle sogar E-Mails, ohne Internet am eigenen Standort.

## Wozu? B14-62
Mailboxen und Netzknoten sind die **Infrastruktur** von Packet Radio. Wer sie nutzt, sollte wissen, wer sie betreibt
und was dort erlaubt ist.

## Hintergrund B14-62
In den 1990er-Jahren gab es in Österreich ein dichtes **Packet-Radio-Netz**: Netzknoten auf Bergen, verbunden über
Funkstrecken, mit Mailboxen in vielen Bundesländern. Vielerorts ist an seine Stelle das **HAMNET** getreten, ein
schnelles IP-Netz der Funkamateure auf Mikrowellen.

Eine Mailbox muss für **alle** Funkamateure zugänglich sein, weil der Amateurfunk offen ist. Die erste Inbetriebnahme
und die Stilllegung muss der Betreiber der Funküberwachung **schriftlich anzeigen**. Digipeater haben ein **X** im
Rufzeichen wie Relais und Klubstationen.

## Quiz
- Welches Protokoll verwendet Packet Radio?
  - [x] AX.25
  - [ ] TCP/IP über WLAN
  - [ ] DVB-T
  - [ ] RTTY
- Was macht ein Digipeater?
  - [x] Er empfängt Pakete und sendet sie weiter.
  - [ ] Er speichert Nachrichten für später.
  - [ ] Er überwacht die Bandgrenzen.
  - [ ] Er wandelt Sprache in Morsezeichen.
- Was gilt für eine Mailbox?
  - [x] Sie darf nicht auf einen bestimmten Personenkreis beschränkt werden.
  - [ ] Sie braucht eine eigene Bewilligung.
  - [ ] Sie darf nur Vereinsmitgliedern offenstehen.
  - [ ] Nachrichten darin dürfen verschlüsselt sein.
- Was passiert in Packet Radio mit fehlerhaften Paketen?
  - [x] Sie werden automatisch wiederholt.
  - [ ] Sie werden ignoriert.
  - [ ] Sie werden per Sprache nachgesendet.
  - [ ] Die Verbindung wird sofort abgebrochen.
