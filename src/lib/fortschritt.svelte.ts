// Lernfortschritt auf diesem Gerät: Stand je Katalogfrage und Lernverlauf je Tag. Export/Import als Datei.
import { migriereStand, parseStand, tag, type Stand } from './lernen';
import { KARTEN, type Lerneinheit } from './inhalt';
import type { PruefErgebnis } from './pruefung';
import { qslStand, type QslSerie } from './spiel';
import { parseSettings, settings, type Settings } from './settings.svelte';
import { load, save } from './storage';

const KEY = 'fortschritt.v1';

export interface Gespeichert {
  stand: Stand;
  /** Einstufungen je Tag (Tagesziel, Serie) */
  verlauf: Record<string, number>;
  /** Erfahrungspunkte */
  xp: number;
  /** erhaltene QSL-Karten: Serie → Datum */
  qsl: Record<string, string>;
  /** Bestwert je Minispiel */
  spiele: Record<string, number>;
  /** letzte Prüfungssimulationen (neueste zuerst, höchstens 20) */
  pruefungen: PruefErgebnis[];
  /** Prüfung bestanden (selbst eingetragen): Prüfungsziel → Datum */
  bestanden: Record<string, string>;
}

function parseVerlauf(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (raw && typeof raw === 'object') {
    for (const [t, n] of Object.entries(raw as Record<string, unknown>)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(t) && Number.isInteger(n) && (n as number) > 0) out[t] = n as number;
    }
  }
  return out;
}

const DATUM = /^\d{4}-\d{2}-\d{2}$/;

function parseZahlen(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(raw)) if (Number.isFinite(v) && (v as number) >= 0) out[k] = v as number;
  return out;
}

function parseQsl(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(raw)) if (typeof v === 'string' && DATUM.test(v)) out[k] = v;
  return out;
}

function parsePruefungen(raw: unknown): PruefErgebnis[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((p) => p && typeof p === 'object' && DATUM.test(p.datum) && ['3', '4', '3to4'].includes(p.ziel) && p.punkte && typeof p.punkte === 'object')
    .map((p) => ({ datum: p.datum, ziel: p.ziel, punkte: parseZahlen(p.punkte) })).slice(0, 20);
}

/** Gespeicherte oder importierte Daten prüfen; Felder, die eine ältere Version nicht kannte, starten leer. */
export function parseGespeichert(raw: unknown): Gespeichert {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    stand: migriereStand(parseStand(r.stand), KARTEN), verlauf: parseVerlauf(r.verlauf),
    xp: Number.isInteger(r.xp) && (r.xp as number) >= 0 ? (r.xp as number) : 0,
    qsl: parseQsl(r.qsl), spiele: parseZahlen(r.spiele), pruefungen: parsePruefungen(r.pruefungen),
    bestanden: parseQsl(r.bestanden),
  };
}

export const fortschritt = $state<Gespeichert>(parseGespeichert(typeof window === 'undefined' ? null : load(KEY, null)));

export function gibXp(n: number): void { fortschritt.xp += n; }

export function persistFortschritt(): void {
  $effect(() => { save(KEY, $state.snapshot(fortschritt)); });
}

/** Eine Einstufung im Verlauf zählen (für Tagesziel und Serie). */
export function zaehleHeute(): void {
  const t = tag(new Date());
  fortschritt.verlauf[t] = (fortschritt.verlauf[t] ?? 0) + 1;
}

interface SicherungKopf {
  app: 'afu-trainer';
  format: 1;
  exportiert: string;
  einstellungen: Settings;
}
export type Sicherung = SicherungKopf & Gespeichert;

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
    ...parseGespeichert(d),
  };
}

export function uebernehme(s: Sicherung): void {
  Object.assign(settings, s.einstellungen);
  const { stand, verlauf, xp, qsl, spiele, pruefungen, bestanden } = s;
  Object.assign(fortschritt, { stand, verlauf, xp, qsl, spiele, pruefungen, bestanden });
}

/** Neu erreichte QSL-Karten vermerken (mit Datum). Einmal erhalten, bleibt eine QSL-Karte – auch wenn Karten später
 *  wieder in ein niedrigeres Fach rutschen. */
export function neueQsl(einheiten: Lerneinheit[]): QslSerie[] {
  const neu: QslSerie[] = [];
  for (const q of qslStand(einheiten, fortschritt.stand)) {
    if (q.fertig && !fortschritt.qsl[q.serie.id]) {
      fortschritt.qsl[q.serie.id] = tag(new Date());
      neu.push(q.serie);
    }
  }
  return neu;
}
