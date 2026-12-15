import { describe, expect, it } from 'vitest';
import { bewerte, kartenFuer, lernstand, migriereStand, parseStand, plusTage, runde, sichereFragen, zaehle, type Stand } from './lernen';
import { parseKarte, type Karte } from './karten';

const karte = (id: string, katalog: string[], gegenstand: Karte['gegenstand'] = 'technik'): Karte => ({
  id, katalog, gegenstand, thema: 't', kernbegriffe: [], quelle: '', status: 'entwurf',
  antwort: 'a', antworten: {}, quiz: [], wozu: 'w', hintergrund: 'h', wozuJe: {}, hintergrundJe: {}, merkhilfe: '', zuPruefen: '',
});

describe('Karteikasten', () => {
  const heute = '2026-12-07';

  it('rechnet Tage über Monatsgrenzen', () => {
    expect(plusTage('2026-12-30', 3)).toBe('2027-01-02');
    expect(plusTage('2027-03-28', 1)).toBe('2027-03-29'); // Zeitumstellung
  });

  it('gewusst: ein Fach weiter, längeres Intervall', () => {
    const a = bewerte(undefined, 'gewusst', heute);
    expect(a).toEqual({ fach: 1, faellig: '2026-12-08', anzahl: 1 });
    const b = bewerte({ fach: 4, faellig: heute, anzahl: 5 }, 'gewusst', heute);
    expect(b).toEqual({ fach: 5, faellig: '2027-01-06', anzahl: 6 });
    expect(bewerte(b, 'gewusst', heute).fach).toBe(5); // nicht über Fach 5
  });

  it('teilweise: Fach bleibt, morgen wieder; nicht gewusst: Fach 1, heute noch', () => {
    expect(bewerte({ fach: 3, faellig: heute, anzahl: 2 }, 'teilweise', heute)).toEqual({ fach: 3, faellig: '2026-12-08', anzahl: 3 });
    expect(bewerte(undefined, 'teilweise', heute).fach).toBe(1);
    expect(bewerte({ fach: 4, faellig: heute, anzahl: 2 }, 'nicht', heute)).toEqual({ fach: 1, faellig: heute, anzahl: 3 });
  });

  it('Runde: fällige zuerst (niedriges Fach vorn), dann begrenzt neue', () => {
    const k = [karte('a', ['T34-01']), karte('b', ['T34-02']), karte('c', ['T34-03']), karte('d', ['T34-04']), karte('e', ['T34-05'])];
    const stand: Stand = {
      a: { fach: 3, faellig: '2026-12-01', anzahl: 3 },
      b: { fach: 1, faellig: heute, anzahl: 1 },
      c: { fach: 2, faellig: '2026-12-20', anzahl: 2 }, // noch nicht fällig
    };
    expect(runde(k, stand, heute, 1).map((x) => x.id)).toEqual(['b', 'a', 'd']);
    expect(zaehle(k, stand, heute)).toEqual({ faellig: 2, neu: 2, sicher: 0, gesamt: 5 });
  });

  it('wählt Karten nach Prüfungsziel', () => {
    const k = [karte('a', ['B3-15']), karte('b', ['B3-15', 'B14-59']), karte('c', ['R-01'])];
    expect(kartenFuer(k, new Set(['B14-59', 'R-01'])).map((x) => x.id)).toEqual(['b', 'c']);
  });

  it('Lernstand je Katalogfrage, Fragen ohne Stand zählen 0', () => {
    const katalog = [{ id: 'T34-01', gegenstand: 'technik' as const }, { id: 'T34-02', gegenstand: 'technik' as const }];
    const s = lernstand(katalog, { 'T34-01': { fach: 5, faellig: '2027-01-01', anzahl: 9 } });
    expect(s.technik).toBe(0.5);
    expect(s.recht).toBe(0);
    const z = sichereFragen(katalog, { 'T34-01': { fach: 4, faellig: '2027-01-01', anzahl: 4 }, 'T34-02': { fach: 3, faellig: heute, anzahl: 3 } });
    expect(z.technik).toEqual({ sicher: 1, gesamt: 2 });
  });

  it('S9+ (Wert 1) erst ab 95 % sicher und ohne neue Frage', () => {
    const katalog = Array.from({ length: 20 }, (_, i) => ({ id: `R-${i + 1}`, gegenstand: 'recht' as const }));
    const st = (fach: number) => ({ fach, faellig: heute, anzahl: fach });
    const alle = (fach: number): Stand => Object.fromEntries(katalog.map((f) => [f.id, st(fach)]));
    expect(lernstand(katalog, alle(4)).recht).toBe(1);
    expect(lernstand(katalog, { ...alle(4), 'R-1': st(1) }).recht).toBe(1); // 19 von 20 = 95 %
    expect(lernstand(katalog, { ...alle(5), 'R-1': st(1), 'R-2': st(3) }).recht).toBeLessThan(1); // 90 %
    const ohne = alle(4); delete ohne['R-1'];
    expect(lernstand(katalog, ohne).recht).toBeLessThan(1); // eine Frage noch nie gelernt
    expect(lernstand(katalog, alle(2)).recht).toBe(0.5);
  });

  it('übernimmt alten Stand je Karte für deren Katalogfragen', () => {
    const k = [karte('relais', ['B3-15', 'B14-59'])];
    const alt = { fach: 2, faellig: heute, anzahl: 2 };
    expect(migriereStand({ relais: alt, 'B3-15': { fach: 4, faellig: heute, anzahl: 5 } }, k))
      .toEqual({ 'B3-15': { fach: 4, faellig: heute, anzahl: 5 }, 'B14-59': alt });
  });

  it('verwirft ungültigen gespeicherten Stand', () => {
    expect(parseStand({ a: { fach: 2, faellig: '2026-12-08', anzahl: 1 }, b: { fach: 9, faellig: 'x', anzahl: 1 }, c: null }))
      .toEqual({ a: { fach: 2, faellig: '2026-12-08', anzahl: 1 } });
  });
});

describe('Lernkarte lesen', () => {
  it('liest Kopfdaten und Abschnitte, Dezimalkomma bleibt ganz', () => {
    const k = parseKarte(`---
id: probe
katalog: [B3-15, B14-59]
gegenstand: betrieb
thema: relaisbetrieb   # Kommentar
kernbegriffe: [Ablage, 7,6 MHz]
status: geprueft
---
## Prüfungsantwort
Antwort **fett**.

## Prüfungsantwort B14-59
Nur für **B14-59**.

## Wozu?
Darum.
## Wozu? B14-59
Darum für B14-59.
## Hintergrund
Mehr.
## Hintergrund B14-59
Mehr zu B14-59.

## Quiz
- Wie groß ist die Ablage auf 2 m?
  - [ ] 1,6 MHz
  - [x] 600 kHz
  - [ ] 7,6 MHz
  > Eingabe 600 kHz
  > unter der Ausgabe.
- Zweite Frage?
  - [x] ja
  - [ ] nein
`);
    expect(k.katalog).toEqual(['B3-15', 'B14-59']);
    expect(k.kernbegriffe).toEqual(['Ablage', '7,6 MHz']);
    expect(k.thema).toBe('relaisbetrieb');
    expect(k.status).toBe('geprueft');
    expect(k.antwort).toBe('Antwort **fett**.');
    expect(k.antworten).toEqual({ 'B14-59': 'Nur für **B14-59**.' });
    expect(k.wozu).toBe('Darum.');
    expect(k.wozuJe).toEqual({ 'B14-59': 'Darum für B14-59.' });
    expect(k.hintergrund).toBe('Mehr.');
    expect(k.hintergrundJe).toEqual({ 'B14-59': 'Mehr zu B14-59.' });
    expect(k.merkhilfe).toBe('');
    expect(k.quiz).toEqual([
      { frage: 'Wie groß ist die Ablage auf 2 m?', richtig: '600 kHz', falsch: ['1,6 MHz', '7,6 MHz'], erklaerung: 'Eingabe 600 kHz unter der Ausgabe.' },
      { frage: 'Zweite Frage?', richtig: 'ja', falsch: ['nein'], erklaerung: '' },
    ]);
  });
});
