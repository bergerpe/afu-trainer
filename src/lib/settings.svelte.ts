// Einstellungen des Trainers (nur auf diesem Gerät gespeichert).
import { STANDARD_ZIEL, type Ziel } from './katalog';
import { load, save } from './storage';

export type Theme = 'light' | 'dark' | 'system';

export interface Settings {
  ziel: Ziel;
  theme: Theme;
  /** false, bis die Begrüßung einmal bestätigt wurde */
  begruesst: boolean;
}

export const KEY = 'settings.v1';

export const DEFAULTS: Settings = { ziel: STANDARD_ZIEL, theme: 'light', begruesst: false };

/** Gespeicherte Werte prüfen; Unbekanntes oder Kaputtes fällt auf die Voreinstellung zurück. */
export function parseSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    ziel: r.ziel === '3' || r.ziel === '4' || r.ziel === '3to4' ? r.ziel : DEFAULTS.ziel,
    theme: r.theme === 'dark' || r.theme === 'system' || r.theme === 'light' ? r.theme : DEFAULTS.theme,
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
