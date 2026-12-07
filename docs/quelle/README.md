# Quelle: Fragenkatalog Amateurfunk 2009

- Herausgeber: Fernmeldebüro (damals Bundesministerium für Verkehr, Innovation und Technologie)
- Download: <https://www.fb.gv.at/Pruefungen/fragenkataloge.html> → „Fragenkatalog (PDF, 189,3 kB)“
- Abgerufen: 2026-12-07 (SHA-256 des PDFs beginnt mit `4d4b126142ba8380`)
- `fragenkatalog-2009.txt`: Textfassung des PDFs (`pdftotext -layout`), Grundlage für `katalog/fragen.json`

Der Katalog enthält nur Fragen, keine Antworten. Die Prüfer formulieren ihre Fragen frei und orientieren sich daran.

## Neu erzeugen

```bash
pdftotext -layout amateur_fragen.pdf docs/quelle/fragenkatalog-2009.txt
python3 -I tools/katalog_parse.py docs/quelle/fragenkatalog-2009.txt katalog/fragen.json
```

Das Skript übernimmt nur die Teile für die Klassen 3 und 4 (Recht, Betrieb 1/4, Betrieb 3, Technik 3/4) und
korrigiert einige Stellen, an denen das PDF Nummern verschiebt. Die Korrekturen sind im Skript begründet.

## Auffälligkeiten im Original (bleiben im Wortlaut, werden in den Lerninhalten richtiggestellt)

- B14-42: „FB engl. faible / gut“ – gemeint ist *fine business* (gut, prima).
- Rechtsteil: verweist auf den Stand 2009 (BMVIT, TKG 2003). Antworten beziehen sich auf die geltende Rechtslage.
- Inhaltsverzeichnis: „3.1. Bewilligungsklasse 3 und 4“ müsste 3.2 heißen; hier als Teil `T34` geführt.
