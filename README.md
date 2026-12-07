# AFU-Trainer

Prüfungstrainer für die österreichische Amateurfunkprüfung, Bewilligungsklassen 3 und 4.
Läuft im Browser (Handy zuerst), ohne Anmeldung; der Lernfortschritt bleibt auf dem eigenen Gerät.
Online: <https://trainer.oe2pdr.org> · Projektseite: <https://www.oe2pdr.org/pruefung/>

- Konzept und Arbeitsplan: [docs/konzept.md](docs/konzept.md)
- Technik und Design wie [Anyway](https://github.com/bergerpe/anyway): Svelte 5, TypeScript, Vite, PWA

## Entwickeln

```bash
npm install
npm run dev      # Entwicklungsserver
npm run check    # Typprüfung
npm test         # Tests
npm run build    # fertige Seite nach dist/
```

## Inhalte und Fehler melden

Die Lernkarten liegen als Markdown unter [`inhalte/`](inhalte/README.md). Karten mit `status: entwurf` sind noch nicht
fachlich gegengelesen. Fehler bitte über den Link unter jeder Karte melden oder als Issue.

## Lizenz

Programmcode: PolyForm Noncommercial 1.0.0. Lerninhalte: CC BY-NC-SA 4.0. Details in [LICENSE.md](LICENSE.md).
