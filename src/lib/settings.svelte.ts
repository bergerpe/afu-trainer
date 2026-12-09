// Einstellungen des Trainers (nur auf diesem Gerät gespeichert).
import { STANDARD_ZIEL, type Gegenstand, type Ziel } from './katalog';
import { load, save } from './storage';

export type Theme = 'light' | 'dark' | 'system';

export interface Settings {
  ziel: Ziel;
  theme: Theme;
  /** Fragen pro Tag */
  tagesziel: number;
  /** Lernrunde nur aus einem Prüfungsgegenstand */
  gebiet: Gegenstand | 'alle';
  /** Prüfungstermin JJJJ-MM-TT, leer = noch keiner */
  termin: string;
  /** false, bis die Begrüßung einmal bestätigt wurde */
  begruesst: boolean;
}

export const KEY = 'settings.v1';

export const TAGESZIELE = [5, 10, 20, 30];

export const DEFAULTS: Settings = { ziel: STANDARD_ZIEL, theme: 'light', tagesziel: 10, gebiet: 'alle', termin: '', begruesst: false };

/** Gespeicherte Werte prüfen; Unbekanntes oder Kaputtes fällt auf die Voreinstellung zurück. */
export function parseSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    ziel: r.ziel === '3' || r.ziel === '4' || r.ziel === '3to4' ? r.ziel : DEFAULTS.ziel,
    theme: r.theme === 'dark' || r.theme === 'system' || r.theme === 'light' ? r.theme : DEFAULTS.theme,
    tagesziel: TAGESZIELE.includes(r.tagesziel as number) ? (r.tagesziel as number) : DEFAULTS.tagesziel,
    gebiet: r.gebiet === 'recht' || r.gebiet === 'betrieb' || r.gebiet === 'technik' ? r.gebiet : 'alle',
    termin: typeof r.termin === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.termin) ? r.termin : '',
    begruesst: r.begruesst === true,
  };
}

export const settings = $state<Settings>(parseSettings(typeof window === 'undefined' ? null : load(KEY, null)));

export function applyTheme(theme: Theme): void {
  if (typeof document !== 'undefined') document.documentElement.dataset.theme = theme;
}

/** Speichert bei jeder Änderung und setzt das Farbschema. Einmal in App.svelte aufrufen. */
export function persistSettings(): void {
  $effect(() => {
    save(KEY, { ...settings });
    applyTheme(settings.theme);
  });
}
