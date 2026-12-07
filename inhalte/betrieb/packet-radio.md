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

## Wozu?
Packet Radio war das „Internet der Funkamateure“. Heute lebt das Prinzip in **APRS** (Positions- und Kurzmeldungen,
z. B. auf 144,800 MHz) weiter.

## Hintergrund
Weil alle Stationen auf einer Frequenz senden, hört jede vorher, ob der Kanal frei ist (CSMA). Mehrere
Verbindungen teilen sich so eine Frequenz – aber je mehr Stationen, desto langsamer.

::bild paket | Die Prüfsumme verrät Übertragungsfehler – das Paket wird dann neu gesendet.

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
