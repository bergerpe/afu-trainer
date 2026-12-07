import { describe, expect, it } from 'vitest';
import { FRAGEN, fragenFuer } from './fragen';
import { fragenAnzahl, TEILE, type Teil } from './katalog';

describe('Katalogdaten', () => {
  it('passen zur Anzahl je Teil', () => {
    for (const t of Object.keys(TEILE) as Teil[]) {
      const nrs = FRAGEN.filter((f) => f.teil === t).map((f) => f.nr);
      expect(nrs.length, t).toBe(TEILE[t].fragen);
      expect(nrs, `${t} lückenlos 1…n`).toEqual(Array.from({ length: nrs.length }, (_, i) => i + 1));
    }
  });

  it('haben eindeutige Kennungen und Fragetext', () => {
    expect(new Set(FRAGEN.map((f) => f.id)).size).toBe(FRAGEN.length);
    for (const f of FRAGEN) {
      expect(f.id).toMatch(/^(R|B14|B3|T34)-\d{2}$/);
      expect(f.frage.length, f.id).toBeGreaterThan(10);
      expect(f.frage, f.id).not.toMatch(/^\d/);
    }
  });

  it('liefert je Ziel die richtigen Fragen', () => {
    expect(fragenFuer('4').length).toBe(fragenAnzahl('4'));
    expect(fragenFuer('3').length).toBe(fragenAnzahl('3'));
    expect(fragenFuer('3to4').every((f) => f.teil === 'B14')).toBe(true);
  });

  it('Q-Gruppen und Abkürzungen sind als Liste erfasst', () => {
    const q = FRAGEN.find((f) => f.id === 'B14-03')!;
    expect(q.liste?.map((l) => l.kuerzel)).toContain('QSY');
    expect(FRAGEN.find((f) => f.id === 'B14-42')!.liste).toHaveLength(15);
  });
});
