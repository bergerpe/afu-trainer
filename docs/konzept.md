# AFU-Trainer – Konzept

Prüfungstrainer für die österreichische Amateurfunkprüfung, **Bewilligungsklassen 3 und 4**.
Läuft im Browser, auf dem Handy zuerst, ohne Anmeldung. Gehostet unter einer Subdomain von oe2pdr.org
**`trainer.oe2pdr.org`**.

Stand: Entwurf vom 2026-12-07, Entscheidungen siehe Abschnitt 8.

## 1. Ausgangslage

**Die Prüfung** (Fernmeldebüro, <https://www.fb.gv.at/Pruefungen/pruefungen-af.html>):

- Nur auf Deutsch. Drei Prüfungsgegenstände: *Rechtliche Bestimmungen*, *Betrieb und Fertigkeiten*,
  *Technische Grundlagen*. Kandidat:innen bekommen **3 Fragen je Gegenstand**, also 9 insgesamt.
- Eine Kommission aus 2 Prüfern: einer prüft Recht, der andere Betrieb und Technik. Etwa 1 Stunde für bis
  zu 4 Kandidat:innen.
- Die Prüfer formulieren die Fragen frei, orientieren sich aber am Fragenkatalog. Der Katalog selbst sagt:
  *„die Fragen [sind] allgemein gehalten und [werden] vom Prüfer in Abhängigkeit vom Gesprächsverlauf …
  ausformuliert“*. Es zählt also, eine Frage **in eigenen Worten kurz und richtig beantworten** zu können.
  Antworten zum Ankreuzen gibt es in der Prüfung nicht.

**Der Fragenkatalog** („Fragenkatalog Amateurfunk 2009“, 20 Seiten, PDF) enthält **nur Fragen, keine
Antworten**. Für die Klassen 3 und 4 gelten:

| Prüfungsgegenstand | Klasse 3 | Klasse 4 | Fragen |
| --- | --- | --- | --- |
| Recht (alle Klassen) | ✔ | ✔ | 61 |
| Betrieb – Klasse 1 und 4 | | ✔ | 74 |
| Betrieb – Klasse 3 | ✔ | | 38 |
| Technik – Klasse 3 und 4 | ✔ | ✔ | 56 |
| **Summe** | **155** | **191** | **229 verschiedene** |

Aufstocker von Klasse 3 auf 4 brauchen nur *Betrieb* (Klasse 1/4) neu.

**Folgerungen für den Trainer:**

1. Die **Antworten und Erklärungen schreiben wir selbst**. Das ist der größte Teil der Arbeit, mehr als
   die App.
2. Der Katalog ist von **2009**. Er spricht noch vom BMVIT und vom alten TKG. Die Rechtsantworten müssen
   sich auf die **geltende Fassung** stützen (TKG 2021, Amateurfunkgesetz, Amateurfunkverordnung, jeweils
   im RIS) und eine Quellenangabe tragen.
3. Viele Fragen kommen in Betrieb 3 und Betrieb 1/4 doppelt vor, zum Beispiel Relaisbetrieb, Rufzeichen,
   Scatter und EME. Inhalte werden **einmal geschrieben und mehreren Katalogfragen zugeordnet**.

## 2. Leitidee: eine Frage, drei Ebenen

Jede Lernkarte hat drei Ebenen. Die erste ist immer sichtbar, die anderen klappt man auf.

| Ebene | Inhalt | Länge |
| --- | --- | --- |
| **Prüfungsantwort** | Was man in der mündlichen Prüfung sagt. Kernbegriffe sind hervorgehoben. | 1–4 Sätze |
| **Wozu brauche ich das?** | Wo es im Funkalltag vorkommt, warum der Gesetzgeber bzw. die Prüfung es verlangt. | 2–3 Sätze |
| **Hintergrund** | Das Verständnis dahinter: Herleitung, Skizze, Beispiel, Rechnung. | beliebig, mit Bildern |

Dazu kommen nach Bedarf eine **Merkhilfe** (Eselsbrücke) und die **Quelle** (z. B. „AFV § 3 Abs. 2“).

**Beispiel (Entwurf, fachlich noch zu prüfen):** *Betrieb Klasse 3, Frage 15: Was versteht man unter
„Frequenzablage“ bei Relaisbetrieb?*

> **Prüfungsantwort:** Ein Relais empfängt auf einer Frequenz und sendet gleichzeitig auf einer anderen. Der
> Abstand zwischen beiden ist die **Ablage**. Im 2-m-Band beträgt sie **600 kHz**, im 70-cm-Band in
> Österreich **7,6 MHz**. Man sendet jeweils auf der niedrigeren Frequenz.
>
> **Wozu?** Ohne die richtige Ablage im Funkgerät erreichst du kein Relais. Das ist der häufigste
> Anfängerfehler im Relaisbetrieb.
>
> **Hintergrund:** Ein Relais kann nicht auf derselben Frequenz hören und senden, sonst würde es sich selbst
> zustopfen. Der Abstand und ein Duplexfilter trennen Sender und Empfänger …

So bleibt die Antwort für die Prüfung kurz und prägnant. Wer verstehen will, bekommt mehr, muss es aber nicht
lesen.

## 3. Lernformen

1. **Lernkarten (Kern).** Passt am besten zur mündlichen Prüfung: Frage lesen, Antwort **laut oder im Kopf
   formulieren**, aufdecken, sich selbst einstufen (*gewusst · teilweise · nicht gewusst*). Wiederholung nach
   dem Karteikastenprinzip (Leitner, 5 Fächer): Gewusstes kommt seltener, Unsicheres öfter.
2. **Schnellquiz.** Für Abwechslung und unterwegs, aus den Kernbegriffen erzeugt: „Welche Aussage stimmt?“,
   „Was fehlt in der Antwort?“, Zuordnen und Lücken füllen. Damit wird nicht die Prüfung geübt, sondern das
   Wissen gefestigt.
3. **Minispiele** für Stoff, der sich gut spielen lässt:
   - Buchstabieralphabet (Rufzeichen und den eigenen Namen buchstabieren, auf Zeit)
   - Q-Gruppen und Abkürzungen (Memory, z. B. QSY ↔ „Frequenzwechsel“, 73, 55, 88)
   - Landeskenner der Nachbarländer
   - Bandgrenzen (Frequenz auf einer Skala einem Band zuordnen; Klasse 3: 2 m / 70 cm, Klasse 4 zusätzlich
     160 m, 80 m, 15 m, 10 m)
   - dB-Rechnen (3 dB = ×2, 10 dB = ×10 …) und Strahlungsleistung (Sender − Kabel + Antenne)
4. **Prüfungssimulation.** Wie beim Fernmeldebüro: 3 Fragen je Gegenstand, zufällig aus dem Katalog der
   gewählten Klasse. Optional mit Zeitlimit je Frage. Am Ende Selbsteinstufung und eine Auswertung je
   Gegenstand mit „Diese Fragen solltest du wiederholen“.

## 4. Spielerische Elemente (dezent)

Mit Funkbezug statt mit Allerweltssymbolen:

- **S-Meter statt Prozentbalken:** Der Lernstand je Prüfungsgegenstand wird als S-Wert angezeigt, von S0 bis
  S9; „S9+“ heißt prüfungsreif.
- **QSL-Karten sammeln:** Für jedes abgeschlossene Themengebiet (z. B. „Ausbreitung“, „Antennen“,
  „Relaisbetrieb“) gibt es eine digitale QSL-Karte. Die Sammlung zeigt den Fortschritt.
  Umgesetzt: 8 Serien (`src/lib/spiel.ts`), eine Serie gilt als erreicht, wenn alle ihre Karten ab Fach 4 sitzen.
  Statt eines Rufzeichens trägt die Karte ein Kürzel (LAW, DX, OHM …), weil echte Präfixe vergeben sind.
- **Tagesserie und Tagesziel** (z. B. 10 Karten). Ein verpasster Tag wird freundlich behandelt, nicht bestraft.
- **Erfahrungspunkte** mit wenigen Stufen: *SWL → Kursteilnehmer:in (100 XP) → Prüfungskandidat:in (25 XP je Katalogfrage) → prüfungsreif (S9+ überall) → QRV (Prüfung bestanden)*.
  „prüfungsreif“ gibt es nicht für Punkte, sondern nur bei S9+ in allen Gegenständen. XP: +10 je eingestufter
  Karte, +5 je richtiger Quizantwort, +50 je Prüfungssimulation.
- Bewusst **keine Ranglisten**: Die würden einen Server und Nutzerdaten brauchen.

## 5. Datenschutz: alles bleibt am Gerät

- Fortschritt, Einstufungen, Serien und QSL-Karten liegen **nur im Browser** (localStorage oder IndexedDB).
  Es gibt keinen Server, kein Konto, keine Cookies, keine Statistik und keine externen Schriften oder CDNs.
  Die Schrift wird wie bei Anyway mitgeliefert. Damit ist **kein Cookie-Banner** nötig.
- **Sichern und Übertragen:** Der Fortschritt lässt sich als Datei exportieren und auf einem anderen Gerät
  importieren. Optional geht das per QR-Code vom Laptop aufs Handy, ebenfalls ohne Server.
- „Fortschritt löschen“ ist in den Einstellungen jederzeit möglich.
- Ein kurzer Datenschutzhinweis steht in der App, verlinkt mit Impressum und Datenschutz von oe2pdr.org.

## 6. Technik

Wie bei Anyway, damit beide Projekte gleich gepflegt werden können:

- **Svelte 5 + TypeScript + Vite**, statische Seite, **PWA** (offline nutzbar, auf den Startbildschirm legbar,
  Service Worker nach dem Muster von Anyway mit Hinweis bei neuer Version).
- **Design von Anyway:** gleiche Farbvariablen (Orange `#c2410c` / `#f97316`), JetBrains Mono, `.card`,
  `.note`, `.choice`, `.label`. **Hell ist Standard.** Dunkel lässt sich in den Einstellungen wählen (hell /
  dunkel / wie das System). Anyway folgt dagegen automatisch dem System.
- **Mobile First:** Eine Spalte, große Tippflächen, Navigation unten. Wichtige Aktionen liegen im
  Daumenbereich (Aufdecken, Einstufen). Ab Tablet-Breite wird es zweispaltig.
- **Nur Deutsch,** `lang="de-AT"`, `translate="no"`. Die zweisprachige Lösung von Anyway entfällt.
- **Tests mit Vitest** (Leitner-Logik, Prüfungsziehung, Datenformat), `svelte-check`.
- **Hosting:** GitHub Pages aus diesem Repo, Datei `public/CNAME`, DNS-Eintrag (CNAME auf
  `bergerpe.github.io`) wie bei `anyway.oe2pdr.org`. **Veröffentlicht wird erst, wenn der Trainer fertig ist.**
  Bis dahin ist das Repo privat und der Deploy-Schritt aus.

### Inhalte als Dateien im Repo

Jede Lernkarte ist eine Markdown-Datei mit Kopfdaten. Inhalte lassen sich so ohne Programmierkenntnisse
bearbeiten, und Änderungen sind in Git nachvollziehbar:

```markdown
---
id: frequenzablage
katalog: [B3-15, B14-59]          # Katalogfragen, die diese Karte abdeckt
klassen: [3, 4]
gegenstand: betrieb
thema: relaisbetrieb               # für QSL-Karten und Themenfilter
kernbegriffe: [Ablage, 600 kHz, 7,6 MHz, Duplex]
quelle: IARU-Region-1-Bandplan; ÖVSV-Relaisliste
status: entwurf                    # entwurf → geprüft (von OE2PDR)
---
## Prüfungsantwort
…
## Wozu?
…
## Hintergrund
…
## Merkhilfe
…
## Quiz
- frage: Wie groß ist die Ablage im 2-m-Band?
  richtig: 600 kHz
  falsch: [1,6 MHz, 7,6 MHz, 6 MHz]
```

Ein Prüfskript beim Bauen stellt sicher, dass jede Katalogfrage der Klassen 3 und 4 durch mindestens eine
Karte abgedeckt ist, dass alle Pflichtfelder gesetzt sind und wie viele Karten noch im Status *entwurf* sind.
Ungeprüfte Karten werden in der App als „Entwurf“ markiert.

## 7. Arbeitsplan

| Schritt | Inhalt | Ergebnis |
| --- | --- | --- |
| **M0 Grundgerüst** | Repo, Node, Svelte/Vite-Gerüst mit Anyway-Design, Tests, CI ohne Deploy | leere App läuft lokal |
| **M1 Katalog erfassen** | alle 229 Katalogfragen als Daten (Wortlaut, Nummer, Klasse, Gegenstand), Datenformat, Prüfskript | Abdeckungsbericht |
| **M2 Lernkarten-MVP** | Kartenmodus, Selbsteinstufung, Leitner, Fortschritt am Gerät, Export/Import; **15 Pilotkarten** (je 5 Recht, Betrieb, Technik) | erste benutzbare Version, Ton der Inhalte festlegen |
| **M3 Inhalte** | alle Karten schreiben (Claude als Entwurf, Peter prüft fachlich); Rechtsteil gegen RIS-Texte | Abdeckung 100 % |
| **M4 Spiel und Prüfung** | Schnellquiz, Minispiele, Prüfungssimulation, S-Meter, QSL-Karten, Serien | vollständiger Trainer |
| **M5 Veröffentlichung** | Datenschutzhinweis, Barrierefreiheit prüfen, Repo öffentlich, Subdomain, Link auf oe2pdr.org/pruefung | online |

M2 ist bewusst klein: Erst an 15 echten Karten sieht man, ob drei Ebenen und Kartenlänge passen, bevor
200 Karten geschrieben werden.

## 8. Entscheidungen (2026-12-07)

- **Subdomain:** `trainer.oe2pdr.org`.
- **Lizenz:** Code unter PolyForm Noncommercial 1.0.0 wie Anyway, Lerninhalte unter **CC BY-NC-SA 4.0**.
- **Katalogtext:** Der Wortlaut der Katalogfragen wird mit Quellenangabe (Fernmeldebüro, Fragenkatalog
  Amateurfunk 2009) übernommen.
- **Klassenwahl:** Beim ersten Start wählt man Klasse 3, Klasse 4 oder Aufstockung 3 → 4.
  **Voreingestellt ist Klasse 4**, weil sie als CEPT-Novizenlizenz auch im Ausland gilt. Die Wahl ist später änderbar.

## 9. Offene Fragen

1. **Inhalte erstellen:** Claude schreibt Entwürfe, Peter prüft fachlich und gibt frei (Status *geprüft*).
   Sollen weitere Personen prüfen, z. B. Prüfer oder Kursleiter des ÖVSV?
2. **Morsetelegraphie** gehört nur zu Klasse 1 und bleibt deshalb außen vor. Ein CW-Spiel könnte später
   als Extra kommen.
