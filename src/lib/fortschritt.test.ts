import { describe, expect, it } from 'vitest';
import { parseGespeichert } from './fortschritt.svelte';

describe('Gespeicherter Fortschritt', () => {
  it('ältere Daten ohne Punkte, QSL und Prüfungen starten leer', () => {
    const g = parseGespeichert({ stand: { ohm: { fach: 2, faellig: '2026-12-08', anzahl: 2 } }, verlauf: { '2026-12-07': 4 } });
    expect(g).toEqual({ stand: { ohm: { fach: 2, faellig: '2026-12-08', anzahl: 2 } }, verlauf: { '2026-12-07': 4 }, xp: 0, qsl: {}, spiele: {}, pruefungen: [] });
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
