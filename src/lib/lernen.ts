// Karteikasten (Leitner) und Lernstand. Reine Funktionen ohne Speicher und ohne Uhr – das Datum wird übergeben.
//
// Fächer 1–5; neue Karten sind in Fach 0. Nach dem Aufdecken stuft man sich selbst ein:
//   gewusst       -> ein Fach weiter, nächste Wiederholung nach INTERVALL[fach] Tagen
//   teilweise     -> Fach bleibt (mindestens 1), morgen wieder
//   nicht gewusst -> zurück in Fach 1, heute noch einmal am Ende der Runde
import type { Gegenstand } from './katalog';
import type { Karte } from './karten';

export type Bewertung = 'gewusst' | 'teilweise' | 'nicht';

export interface KartenStand {
  fach: number;
  /** nächste Wiederholung, Datum JJJJ-MM-TT */
  faellig: string;
  /** wie oft eingestuft */
  anzahl: number;
}

export type Stand = Record<string, KartenStand>;

export const MAX_FACH = 5;
/** Tage bis zur nächsten Wiederholung, je Fach nach „gewusst“ */
export const INTERVALL = [0, 1, 3, 7, 14, 30];

export function tag(d: Date): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

export function plusTage(t: string, n: number): string {
  const [j, m, d] = t.split('-').map(Number);
  return tag(new Date(j, m - 1, d + n));
}

export function bewerte(alt: KartenStand | undefined, b: Bewertung, heute: string): KartenStand {
  const fach = alt?.fach ?? 0;
  const anzahl = (alt?.anzahl ?? 0) + 1;
  if (b === 'gewusst') {
    const neu = Math.min(MAX_FACH, fach + 1);
    return { fach: neu, faellig: plusTage(heute, INTERVALL[neu]), anzahl };
  }
  if (b === 'teilweise') return { fach: Math.max(1, fach), faellig: plusTage(heute, 1), anzahl };
  return { fach: 1, faellig: heute, anzahl };
}

/** Karten, die zum Prüfungsziel gehören (mindestens eine Katalogfrage des Ziels). */
export function kartenFuer(karten: Karte[], katalogIds: Set<string>): Karte[] {
  return karten.filter((k) => k.katalog.some((id) => katalogIds.has(id)));
}

/**
 * Lernrunde für heute: zuerst fällige Wiederholungen (niedriges Fach zuerst), dann bis zu `neu` neue Karten.
 */
export function runde(karten: Karte[], stand: Stand, heute: string, neu: number): Karte[] {
  const faellig = karten
    .filter((k) => stand[k.id] && stand[k.id].faellig <= heute)
    .sort((a, b) => stand[a.id].fach - stand[b.id].fach || stand[a.id].faellig.localeCompare(stand[b.id].faellig));
  const neue = karten.filter((k) => !stand[k.id]).slice(0, neu);
  return [...faellig, ...neue];
}

export function zaehle(karten: Karte[], stand: Stand, heute: string) {
  let faellig = 0, neu = 0, sicher = 0;
  for (const k of karten) {
    const s = stand[k.id];
    if (!s) neu++;
    else {
      if (s.faellig <= heute) faellig++;
      if (s.fach >= 4) sicher++;
    }
  }
  return { faellig, neu, sicher, gesamt: karten.length };
}

/**
 * Lernstand je Prüfungsgegenstand, 0 … 1: Anteil der Katalogfragen, die sicher beherrscht werden.
 * Eine Katalogfrage zählt mit dem besten Fach der Karten, die sie abdecken (Fach 5 = 1,0).
 * Katalogfragen ohne Karte zählen als 0 – das S-Meter zeigt also ehrlich, wie viel vom Prüfungsstoff sitzt.
 */
export function lernstand(katalog: { id: string; gegenstand: Gegenstand }[], karten: Karte[], stand: Stand): Record<Gegenstand, number> {
  const best = new Map<string, number>();
  for (const k of karten) {
    const f = stand[k.id]?.fach ?? 0;
    for (const id of k.katalog) best.set(id, Math.max(best.get(id) ?? 0, f));
  }
  const summe: Record<Gegenstand, [number, number]> = { recht: [0, 0], betrieb: [0, 0], technik: [0, 0] };
  for (const f of katalog) {
    summe[f.gegenstand][0] += (best.get(f.id) ?? 0) / MAX_FACH;
    summe[f.gegenstand][1] += 1;
  }
  const q = ([a, n]: [number, number]) => (n ? a / n : 0);
  return { recht: q(summe.recht), betrieb: q(summe.betrieb), technik: q(summe.technik) };
}

/** Je Prüfungsgegenstand: wie viele Katalogfragen sicher sitzen (beste Karte ab Fach 4) und wie viele es gibt. */
export function sichereFragen(katalog: { id: string; gegenstand: Gegenstand }[], karten: Karte[], stand: Stand): Record<Gegenstand, { sicher: number; gesamt: number }> {
  const sicher = new Set<string>();
  for (const k of karten) if ((stand[k.id]?.fach ?? 0) >= 4) k.katalog.forEach((id) => sicher.add(id));
  const out: Record<Gegenstand, { sicher: number; gesamt: number }> = {
    recht: { sicher: 0, gesamt: 0 }, betrieb: { sicher: 0, gesamt: 0 }, technik: { sicher: 0, gesamt: 0 },
  };
  for (const f of katalog) { out[f.gegenstand].gesamt++; if (sicher.has(f.id)) out[f.gegenstand].sicher++; }
  return out;
}

/** Stand aus dem Speicher oder einer Importdatei prüfen; Ungültiges wird verworfen. */
export function parseStand(raw: unknown): Stand {
  const out: Stand = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [id, v] of Object.entries(raw as Record<string, unknown>)) {
    const s = v as Partial<KartenStand>;
    if (s && Number.isInteger(s.fach) && s.fach! >= 0 && s.fach! <= MAX_FACH && typeof s.faellig === 'string'
        && /^\d{4}-\d{2}-\d{2}$/.test(s.faellig) && Number.isInteger(s.anzahl)) {
      out[id] = { fach: s.fach!, faellig: s.faellig, anzahl: s.anzahl! };
    }
  }
  return out;
}
