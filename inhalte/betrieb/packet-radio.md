---
id: packet-radio
katalog: [B3-31, B14-61, B14-62]
gegenstand: betrieb
thema: digital
kernbegriffe: [Datenübertragung in Paketen, AX.25, TNC, Adresse mit Rufzeichen, Prüfsumme, automatische Wiederholung, Mailbox, Digipeater, Netzknoten, APRS, Mailbox offen für alle]
quelle: AFV § 5 Abs. 5, § 20, § 25
status: entwurf
---
## Prüfungsantwort
**Packet Radio**: digitale Datenübertragung, bei der die Daten in **Pakete** mit **Absender- und Zieladresse
(Rufzeichen)** und **Prüfsumme** aufgeteilt werden (Protokoll **AX.25**). Fehlerhafte Pakete werden **automatisch
wiederholt**. Gerät: **TNC** oder Soundkarten-Modem am Funkgerät.
- **Mailbox**: speichert Nachrichten und gibt sie **zeitversetzt** wieder (Zusatzfunktion einer Relais- oder
  Klubstation). Sie darf **nicht auf einen bestimmten Personenkreis beschränkt** werden; Inbetriebnahme und
  Stilllegung sind der Funküberwachung **anzuzeigen**.
- **Digipeater**: eine Station, die Pakete **empfängt und weitersendet** (Rufzeichen mit X…R).
- **Netzknoten**: verbinden Digipeater untereinander zu einem **Netz** und leiten Verbindungen weiter.
**Betrieblich**: Das Rufzeichen steht im **Adressfeld**; ist es nicht das zugeteilte Rufzeichen, muss dieses im
Text am Beginn, am Ende und alle zehn Minuten stehen. Inhalt: wie jeder Amateurfunk – offen, kein Geschäft.

## Wozu?
Packet Radio war das „Internet der Funkamateure“. Heute lebt das Prinzip in **APRS** (Positions- und Kurzmeldungen,
z. B. auf 144,800 MHz) weiter.

## Hintergrund
Weil alle Stationen auf einer Frequenz senden, hört jede vorher, ob der Kanal frei ist (CSMA). Mehrere
Verbindungen teilen sich so eine Frequenz – aber je mehr Stationen, desto langsamer.

::bild paket | Die Prüfsumme verrät Übertragungsfehler – das Paket wird dann neu gesendet.

