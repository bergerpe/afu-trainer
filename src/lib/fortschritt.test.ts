import { describe, expect, it } from 'vitest';
import { parseGespeichert } from './fortschritt.svelte';
import { KARTEN } from './inhalt';

describe('Gespeicherter Fortschritt', () => {
  it('ältere Daten ohne Punkte, QSL und Prüfungen starten leer', () => {
    const g = parseGespeichert({ stand: { 'T34-01': { fach: 2, faellig: '2026-12-08', anzahl: 2 } }, verlauf: { '2026-12-07': 4 } });
    expect(g).toEqual({ stand: { 'T34-01': { fach: 2, faellig: '2026-12-08', anzahl: 2 } }, verlauf: { '2026-12-07': 4 }, xp: 0, qsl: {}, spiele: {}, pruefungen: [], bestanden: {} });
  });
  it('alter Stand je Lernkarte gilt für alle Katalogfragen der Karte', () => {
    const k = KARTEN.find((x) => x.katalog.length > 1)!;
    const s = { fach: 3, faellig: '2026-12-20', anzahl: 4 };
    const g = parseGespeichert({ stand: { [k.id]: s, [k.katalog[0]]: { fach: 1, faellig: '2026-12-08', anzahl: 1 }, unbekannt: s } });
    expect(Object.keys(g.stand).sort()).toEqual([...k.katalog].sort());
    expect(g.stand[k.katalog[0]].fach).toBe(1);
    expect(g.stand[k.katalog[1]]).toEqual(s);
  });
  it('verwirft Ungültiges', () => {
    const g = parseGespeichert({ xp: -5, qsl: { recht: 'gestern', antennen: '2026-12-01' }, spiele: { band: 'viel', db: 7 },
      pruefungen: [{ datum: '2026-12-07', ziel: '4', punkte: { recht: 2 } }, { datum: 'x', ziel: '9' }] });
    expect(g.xp).toBe(0);
    expect(g.qsl).toEqual({ antennen: '2026-12-01' });
    expect(g.spiele).toEqual({ db: 7 });
    expect(g.pruefungen).toEqual([{ datum: '2026-12-07', ziel: '4', punkte: { recht: 2 } }]);
  });
});
