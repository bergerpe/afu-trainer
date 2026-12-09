import { describe, expect, it } from 'vitest';
import { DEFAULTS, parseSettings } from './settings.svelte';

describe('Einstellungen', () => {
  it('Voreinstellung: Klasse 4, hell, Begrüßung offen', () => {
    expect(parseSettings(null)).toEqual({ ziel: '4', theme: 'light', tagesziel: 10, gebiet: 'alle', termin: '', begruesst: false });
    expect(DEFAULTS.theme).toBe('light');
  });

  it('übernimmt gültige Werte', () => {
    expect(parseSettings({ ziel: '3to4', theme: 'dark', tagesziel: 20, gebiet: 'technik', termin: '2027-03-31', begruesst: true })).toEqual({ ziel: '3to4', theme: 'dark', tagesziel: 20, gebiet: 'technik', termin: '2027-03-31', begruesst: true });
  });

  it('verwirft Ungültiges', () => {
    expect(parseSettings({ ziel: '1', theme: 'pink', tagesziel: 7, gebiet: 'alles', termin: '31.3.2027', begruesst: 'ja' })).toEqual(DEFAULTS);
    expect(parseSettings('kaputt')).toEqual(DEFAULTS);
  });
});
