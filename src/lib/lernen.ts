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
 * Lernrunde für heute: zuerst fällige Wiederholungen (niedriges Fach zuerst), dann bis zu `neu` neue.
 * Gelernt wird je Katalogfrage; `id` ist die Nummer der Katalogfrage.
 */
export function runde<T extends { id: string }>(einheiten: T[], stand: Stand, heute: string, neu: number): T[] {
  const faellig = einheiten
    .filter((k) => stand[k.id] && stand[k.id].faellig <= heute)
    .sort((a, b) => stand[a.id].fach - stand[b.id].fach || stand[a.id].faellig.localeCompare(stand[b.id].faellig));
  const neue = einheiten.filter((k) => !stand[k.id]).slice(0, neu);
  return [...faellig, ...neue];
}

export function zaehle(einheiten: { id: string }[], stand: Stand, heute: string) {
  let faellig = 0, neu = 0, sicher = 0;
  for (const k of einheiten) {
    const s = stand[k.id];
    if (!s) neu++;
    else {
      if (s.faellig <= heute) faellig++;
      if (s.fach >= SICHER_FACH) sicher++;
    }
  }
  return { faellig, neu, sicher, gesamt: einheiten.length };
}

/** Ab diesem Fach sitzt eine Katalogfrage sicher (Fortschritt, QSL-Karten, Lernplan) */
export const SICHER_FACH = 4;
/** Prüfungsreif (S9+) ist ein Gegenstand, wenn so viele seiner Fragen sicher sitzen und jede schon einmal dran war */
export const REIF_ANTEIL = 0.95;

/**
 * Lernstand je Prüfungsgegenstand, 0 … 1 (für das S-Meter): Mittel der Fächer aller Katalogfragen, wobei
 * ab Fach 4 („sicher“) voll gezählt wird. 1 (S9+) gibt es nur, wenn der Gegenstand prüfungsreif ist – mindestens
 * 95 % sicher und keine Frage mehr neu. So ist S9+ mit dem empfohlenen Lernplan erreichbar, und ein einzelner
 * Ausrutscher kurz vor der Prüfung kostet es nicht gleich wieder.
 * Katalogfragen ohne Lernkarte zählen als 0 – das S-Meter zeigt also ehrlich, wie viel vom Prüfungsstoff sitzt.
 */
export function lernstand(katalog: { id: string; gegenstand: Gegenstand }[], stand: Stand): Record<Gegenstand, number> {
  const z = { recht: [0, 0, 0, 0], betrieb: [0, 0, 0, 0], technik: [0, 0, 0, 0] } as Record<Gegenstand, number[]>;
  for (const f of katalog) {
    const fach = stand[f.id]?.fach ?? 0;
    const s = z[f.gegenstand];
    s[0] += Math.min(fach, SICHER_FACH) / SICHER_FACH;
    s[1] += 1;
    if (fach >= SICHER_FACH) s[2] += 1;
    if (fach === 0) s[3] += 1;
  }
  const q = ([summe, n, sicher, neu]: number[]) =>
    !n ? 0 : sicher >= REIF_ANTEIL * n && neu === 0 ? 1 : Math.min(summe / n, 0.99);
  return { recht: q(z.recht), betrieb: q(z.betrieb), technik: q(z.technik) };
}

/** Je Prüfungsgegenstand: wie viele Katalogfragen sicher sitzen (ab Fach 4) und wie viele es gibt. */
export function sichereFragen(katalog: { id: string; gegenstand: Gegenstand }[], stand: Stand): Record<Gegenstand, { sicher: number; gesamt: number }> {
  const out: Record<Gegenstand, { sicher: number; gesamt: number }> = {
    recht: { sicher: 0, gesamt: 0 }, betrieb: { sicher: 0, gesamt: 0 }, technik: { sicher: 0, gesamt: 0 },
  };
  for (const f of katalog) { out[f.gegenstand].gesamt++; if ((stand[f.id]?.fach ?? 0) >= SICHER_FACH) out[f.gegenstand].sicher++; }
  return out;
}

/** Katalognummer wie „R-01“, „B14-59“, „T34-120“ */
export const KATALOG_ID = /^(R|B14|B3|T34)-\d+$/;

/**
 * Früher wurde je Lernkarte gelernt, jetzt je Katalogfrage. Ein alter Eintrag unter der Karten-ID gilt für alle
 * Katalogfragen der Karte (ein schon vorhandener Eintrag je Frage hat Vorrang).
 */
export function migriereStand(stand: Stand, karten: Karte[]): Stand {
  const out: Stand = {};
  const alt: [string, KartenStand][] = [];
  for (const [id, s] of Object.entries(stand)) {
    if (KATALOG_ID.test(id)) out[id] = s;
    else alt.push([id, s]);
  }
  for (const [id, s] of alt) {
    const k = karten.find((x) => x.id === id);
    if (k) for (const f of k.katalog) out[f] ??= { ...s };
  }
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
