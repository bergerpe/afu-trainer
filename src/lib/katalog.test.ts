import { describe, expect, it } from 'vitest';
import { fragenAnzahl, gegenstaendeFuer, STANDARD_ZIEL, teileFuer } from './katalog';

describe('Katalog', () => {
  it('Klasse 4 ist voreingestellt', () => expect(STANDARD_ZIEL).toBe('4'));

  it('ordnet die Katalogteile den Klassen zu', () => {
    expect(teileFuer('4')).toEqual(['R', 'B14', 'T34']);
    expect(teileFuer('3')).toEqual(['R', 'B3', 'T34']);
    expect(teileFuer('3to4')).toEqual(['B14']);
  });

  it('zählt die Fragen wie im Konzept', () => {
    expect(fragenAnzahl('3')).toBe(155);
    expect(fragenAnzahl('4')).toBe(191);
    expect(fragenAnzahl('3to4')).toBe(74);
  });

  it('Aufstockung prüft nur Betrieb', () => {
    expect(gegenstaendeFuer('4')).toEqual(['recht', 'betrieb', 'technik']);
    expect(gegenstaendeFuer('3to4')).toEqual(['betrieb']);
  });
});
