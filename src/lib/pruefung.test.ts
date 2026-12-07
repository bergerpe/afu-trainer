import { describe, expect, it } from 'vitest';
import { auswerten, einschaetzung, ziehePruefung } from './pruefung';
import { fragenFuer } from './fragen';
import { kartenFuerZiel } from './inhalt';
import { TEILE } from './katalog';
import { seeded } from './zufall';

describe('Prüfungssimulation', () => {
  it('Klasse 4: je 3 Fragen aus Recht, Betrieb, Technik, aus dem richtigen Katalogteil, ohne doppelte Karte', () => {
    for (let s = 1; s <= 20; s++) {
      const p = ziehePruefung('4', fragenFuer('4'), kartenFuerZiel('4'), seeded(s));
      expect(p.map((f) => f.gegenstand)).toEqual(['recht', 'recht', 'recht', 'betrieb', 'betrieb', 'betrieb', 'technik', 'technik', 'technik']);
      expect(p.every((f) => ['R', 'B14', 'T34'].includes(f.frage.teil))).toBe(true);
      expect(new Set(p.map((f) => f.karte.id)).size).toBe(9);
      expect(p.every((f) => f.karte.katalog.includes(f.frage.id))).toBe(true);
    }
  });
  it('Klasse 3 nimmt Betrieb aus B3, Aufstockung 3→4 nur Betrieb B14', () => {
    expect(ziehePruefung('3', fragenFuer('3'), kartenFuerZiel('3'), seeded(7)).filter((f) => f.gegenstand === 'betrieb').every((f) => f.frage.teil === 'B3')).toBe(true);
    const a = ziehePruefung('3to4', fragenFuer('3to4'), kartenFuerZiel('3to4'), seeded(7));
    expect(a).toHaveLength(3);
    expect(a.every((f) => TEILE[f.frage.teil].gegenstand === 'betrieb' && f.frage.teil === 'B14')).toBe(true);
  });
  it('wertet Punkte je Gegenstand aus', () => {
    const p = ziehePruefung('4', fragenFuer('4'), kartenFuerZiel('4'), seeded(3));
    const e = auswerten(p, ['richtig', 'teilweise', 'falsch', 'richtig', 'richtig', 'richtig', 'falsch', 'falsch', 'teilweise']);
    expect(e).toEqual({ recht: 1.5, betrieb: 3, technik: 0.5 });
    expect(einschaetzung(3)).toBe('gut');
    expect(einschaetzung(2)).toBe('knapp');
    expect(einschaetzung(1.5)).toBe('ueben');
  });
});
