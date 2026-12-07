# Lerninhalte

Eine Lernkarte pro Datei, Unterordner je Prüfungsgegenstand (`recht/`, `betrieb/`, `technik/`).
Lizenz: CC BY-NC-SA 4.0 (siehe `LICENSE.md`). Format und Leitidee: `docs/konzept.md`, Abschnitte 2 und 6.

```markdown
---
id: frequenzablage
katalog: [B3-15, B14-59]
gegenstand: betrieb
thema: relaisbetrieb
kernbegriffe: [Ablage, 600 kHz, 7,6 MHz, Duplex]
quelle: IARU-Region-1-Bandplan
status: entwurf
---
## Prüfungsantwort
## Wozu?
## Hintergrund
## Merkhilfe        (optional)
## Quiz
## Zu prüfen        (optional, wird in der App nicht gezeigt)
```

**Eine Antwort je Katalogfrage.** Gehören mehrere Katalogfragen zu einer Karte, bekommt jede ihren eigenen Abschnitt
`## Prüfungsantwort B3-15`, `## Prüfungsantwort B14-59` … – die Antwort bezieht sich genau auf diese Frage.
„Wozu?“, „Hintergrund“ und „Merkhilfe“ teilen sich die Fragen der Karte.

**Quiz** (fürs Schnellquiz): mindestens zwei Auswahlfragen, je eine richtige und zwei bis drei sicher falsche Antworten,
optional eine Erklärung:

```markdown
## Quiz
- Wie groß ist die Ablage bei 2-m-Relais?
  - [x] 600 kHz
  - [ ] 7,6 MHz
  - [ ] 1,6 MHz
  > Die Eingabe liegt 600 kHz unter der Ausgabe.
```

`status: entwurf` → von Claude geschrieben, noch nicht fachlich geprüft. `status: geprueft` → von OE2PDR freigegeben.

`npm run abdeckung` zeigt, welche Katalogfragen schon eine Karte haben (`-- --offen` listet die fehlenden).

## Abbildungen

SVG-Dateien in `inhalte/bilder/`, in einer Karte als eigene Zeile: `::bild name | Bildunterschrift`.

- **Breite 300** (`viewBox="0 0 300 …"`), Hochformat erlaubt: So ist die Schrift am Handy nie kleiner als der
  übrige Text der App (geprüft bis 320 px Bildschirmbreite).
- Nur die Klassen aus `src/app.css` verwenden (`linie`, `duenn`, `akzent`, `akzent-f`, `ok`, `ok-f`, `rot`, `rot-f`, `dunkel-f`, `flaeche`, `flaeche-a`,
  Text: Standard 15 px, `klein` 14 px, `a`, `ok-t`, `rot-t`, `fett`) – keine festen Farben, damit hell und dunkel passen.
- `<title>` mit einer Beschreibung in Worten (für Screenreader).
- IDs (z. B. für Pfeilspitzen) mit eigenem Präfix je Datei, weil die SVGs in die Seite eingebettet werden.
- Prüfen: `node ~/assistant/tools/browser/bilder-vorschau.mjs AUSGABEORDNER [name]` rendert hell und dunkel und
  meldet Text außerhalb der Zeichenfläche.

## Tabellen

Tabellen sind erlaubt, höchstens drei schmale Spalten (Handy). **Nach einer Tabelle immer eine Leerzeile**, sonst
wird der folgende Text als Tabellenzeile gelesen – `npm run abdeckung` meldet das als Fehler.
