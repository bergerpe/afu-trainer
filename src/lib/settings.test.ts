import { describe, expect, it } from 'vitest';
import { DEFAULTS, parseSettings } from './settings.svelte';

describe('Einstellungen', () => {
  it('Voreinstellung: Klasse 4, hell, Begrüßung offen', () => {
    expect(parseSettings(null)).toEqual({ ziel: '4', theme: 'light', tagesziel: 10, gebiet: 'alle', begruesst: false });
    expect(DEFAULTS.theme).toBe('light');
  });

  it('übernimmt gültige Werte', () => {
    expect(parseSettings({ ziel: '3to4', theme: 'dark', tagesziel: 20, gebiet: 'technik', begruesst: true })).toEqual({ ziel: '3to4', theme: 'dark', tagesziel: 20, gebiet: 'technik', begruesst: true });
  });

  it('verwirft Ungültiges', () => {
    expect(parseSettings({ ziel: '1', theme: 'pink', tagesziel: 7, gebiet: 'alles', begruesst: 'ja' })).toEqual(DEFAULTS);
    expect(parseSettings('kaputt')).toEqual(DEFAULTS);
  });
});
