# AFU-Trainer

Prüfungstrainer für die österreichische Amateurfunkprüfung, Bewilligungsklassen 3 und 4.
Läuft im Browser (Handy zuerst), ohne Anmeldung; der Lernfortschritt bleibt auf dem eigenen Gerät.
Ziel: <https://trainer.oe2pdr.org> (noch nicht veröffentlicht).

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

## Lizenz

Programmcode: PolyForm Noncommercial 1.0.0. Lerninhalte: CC BY-NC-SA 4.0. Details in [LICENSE.md](LICENSE.md).
