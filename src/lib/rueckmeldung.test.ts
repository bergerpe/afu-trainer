import { describe, expect, it } from 'vitest';
import { exportDaten, parseRueckmeldungen, schalteMarke } from './rueckmeldung.svelte';

describe('Rückmeldungen der Vortester', () => {
  it('„Passt so“ und Kritikpunkte schließen sich aus, erneutes Tippen nimmt zurück', () => {
    expect(schalteMarke([], 'zu-detailliert')).toEqual(['zu-detailliert']);
    expect(schalteMarke(['zu-detailliert'], 'fehler')).toEqual(['zu-detailliert', 'fehler']);
    expect(schalteMarke(['zu-detailliert', 'fehler'], 'passt')).toEqual(['passt']);
    expect(schalteMarke(['passt'], 'zu-einfach')).toEqual(['zu-einfach']);
    expect(schalteMarke(['zu-einfach'], 'zu-einfach')).toEqual([]);
  });

  it('kaputte oder leere Einträge werden beim Laden verworfen', () => {
    const r = parseRueckmeldungen({
      aktiv: true, tester: 'OE2XYZ',
      eintraege: {
        'R-01': { karte: 'rechtsgrundlagen', marken: ['passt', 'quatsch'], kommentar: '', geaendert: '2026-12-09T10:00:00Z' },
        'R-02': { marken: [], kommentar: '   ' },
        'R-03': 'kaputt',
        'B14-05': { karte: 'split', marken: [], kommentar: 'Beispiel fehlt' },
      },
    });
    expect(r.aktiv).toBe(true);
    expect(r.tester).toBe('OE2XYZ');
    expect(Object.keys(r.eintraege)).toEqual(['R-01', 'B14-05']);
    expect(r.eintraege['R-01'].marken).toEqual(['passt']);
    expect(r.eintraege['B14-05']).toEqual({ karte: 'split', marken: [], kommentar: 'Beispiel fehlt', geaendert: '' });
    expect(parseRueckmeldungen(null)).toEqual({ aktiv: false, tester: '', eintraege: {} });
  });

  it('Export ist nach Katalogreihenfolge sortiert und enthält den Fragetext', () => {
    const r = parseRueckmeldungen({ tester: ' Anna ', eintraege: {
      'T34-02': { karte: 'b', marken: ['fehler'], kommentar: 'x' },
      'R-10': { karte: 'a', marken: ['passt'], kommentar: '' },
    } });
    const e = exportDaten(r, '1.2.3', (id) => `Text ${id}`, ['R-10', 'B14-01', 'T34-02']);
    expect(e.tester).toBe('Anna');
    expect(e.anzahl).toBe(2);
    expect(e.rueckmeldungen.map((x) => x.frage)).toEqual(['R-10', 'T34-02']);
    expect(e.rueckmeldungen[1]).toMatchObject({ frage: 'T34-02', frageText: 'Text T34-02', karte: 'b', marken: ['fehler'], kommentar: 'x' });
  });
});
