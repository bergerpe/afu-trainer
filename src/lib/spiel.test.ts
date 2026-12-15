import { describe, expect, it } from 'vitest';
import { qslStand, rang, serie, themenOhneQsl } from './spiel';
import { EINHEITEN, KARTEN } from './inhalt';

describe('Tagesserie', () => {
  it('zählt aufeinanderfolgende Tage bis heute', () => {
    expect(serie({ '2026-12-05': 3, '2026-12-06': 1, '2026-12-07': 2 }, '2026-12-07')).toBe(3);
  });
  it('läuft weiter, wenn heute noch nicht gelernt wurde', () => {
    expect(serie({ '2026-12-05': 3, '2026-12-06': 1 }, '2026-12-07')).toBe(2);
  });
  it('ein einzelner Ruhetag unterbricht die Serie nicht', () => {
    expect(serie({ '2026-12-03': 1, '2026-12-05': 1, '2026-12-07': 1 }, '2026-12-07')).toBe(3);
  });
  it('zwei Ruhetage beenden sie', () => {
    expect(serie({ '2026-12-01': 1, '2026-12-04': 1, '2026-12-07': 1 }, '2026-12-07')).toBe(1);
    expect(serie({ '2026-12-01': 1 }, '2026-12-07')).toBe(0);
  });
});

describe('Rang', () => {
  it('nach Erfahrungspunkten, prüfungsreif nur über das S-Meter', () => {
    expect(rang(0, false, 191).rang.titel).toBe('SWL');
    expect(rang(300, false, 191).rang.titel).toBe('Kursteilnehmer:in');
    expect(rang(300, false, 191).naechster).toMatchObject({ titel: 'Prüfungskandidat:in', ab: 191 * 25 });
    expect(rang(99999, false, 191).rang.titel).toBe('Prüfungskandidat:in');
    expect(rang(99999, false, 191).naechster?.titel).toBe('prüfungsreif');
    expect(rang(0, true, 191).rang.titel).toBe('prüfungsreif');
    // weniger Stoff (Aufstockung 3 → 4): Kandidat entsprechend früher
    expect(rang(74 * 25, false, 74).rang.titel).toBe('Prüfungskandidat:in');
    expect(rang(0, true, 191, true)).toMatchObject({ rang: { titel: 'QRV' }, naechster: null });
  });
});

describe('QSL-Karten', () => {
  it('jedes Thema gehört zu einer QSL-Serie', () => {
    expect(themenOhneQsl(KARTEN)).toEqual([]);
  });
  it('eine Serie ist fertig, wenn alle ihre Fragen sicher sitzen', () => {
    const aus = EINHEITEN.filter((e) => e.karte.thema === 'ausbreitung');
    const stand = Object.fromEntries(aus.map((e) => [e.id, { fach: 4, faellig: '2099-01-01', anzahl: 3 }]));
    const q = qslStand(EINHEITEN, stand);
    expect(q.find((x) => x.serie.id === 'ausbreitung')?.fertig).toBe(true);
    expect(q.find((x) => x.serie.id === 'antennen')?.fertig).toBe(false);
  });
});
