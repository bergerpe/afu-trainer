// Lernfortschritt auf diesem Gerät: Stand je Karte und Lernverlauf je Tag. Export/Import als Datei.
import { parseStand, tag, type Stand } from './lernen';
import { parseSettings, settings, type Settings } from './settings.svelte';
import { load, save } from './storage';

const KEY = 'fortschritt.v1';

interface Gespeichert { stand: Stand; verlauf: Record<string, number> }

function parseVerlauf(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (raw && typeof raw === 'object') {
    for (const [t, n] of Object.entries(raw as Record<string, unknown>)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(t) && Number.isInteger(n) && (n as number) > 0) out[t] = n as number;
    }
  }
  return out;
}

const start = (typeof window === 'undefined' ? null : load<Partial<Gespeichert> | null>(KEY, null)) ?? {};
export const fortschritt = $state<Gespeichert>({ stand: parseStand(start.stand), verlauf: parseVerlauf(start.verlauf) });

export function persistFortschritt(): void {
  $effect(() => { save(KEY, $state.snapshot(fortschritt)); });
}

/** Eine Einstufung im Verlauf zählen (für Tagesziel und Serie). */
export function zaehleHeute(): void {
  const t = tag(new Date());
  fortschritt.verlauf[t] = (fortschritt.verlauf[t] ?? 0) + 1;
}

export interface Sicherung {
  app: 'afu-trainer';
  format: 1;
  exportiert: string;
  einstellungen: Settings;
  stand: Stand;
  verlauf: Record<string, number>;
}

export function sicherung(): Sicherung {
  return {
    app: 'afu-trainer', format: 1, exportiert: new Date().toISOString(),
    einstellungen: $state.snapshot(settings), ...$state.snapshot(fortschritt),
  };
}

/** Sicherungsdatei prüfen. Wirft einen verständlichen Fehler, wenn es keine Sicherung des Trainers ist. */
export function leseSicherung(text: string): Sicherung {
  let d: Partial<Sicherung>;
  try { d = JSON.parse(text); } catch { throw new Error('Die Datei ist keine gültige Sicherung (kein JSON).'); }
  if (d?.app !== 'afu-trainer' || d.format !== 1) throw new Error('Die Datei ist keine Sicherung des AFU-Trainers.');
  return {
    app: 'afu-trainer', format: 1, exportiert: String(d.exportiert ?? ''),
    einstellungen: { ...parseSettings(d.einstellungen), begruesst: true },
    stand: parseStand(d.stand), verlauf: parseVerlauf(d.verlauf),
  };
}

export function uebernehme(s: Sicherung): void {
  Object.assign(settings, s.einstellungen);
  fortschritt.stand = s.stand;
  fortschritt.verlauf = s.verlauf;
}
