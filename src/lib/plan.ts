// Lernplan bis zum Prüfungstermin. Reine Funktionen, das Datum wird übergeben.
//
// Grundlage ist der Karteikasten (lernen.ts): Eine neue Frage sitzt „sicher“ (Fach 4) frühestens nach
// 1 + 3 + 7 = 11 Tagen, wenn sie jedes Mal gewusst wird. Wer an Tag x neu lernt, sollte also bis x + 11 Zeit haben.
// Dazu kommt eine Reserve für Fehler, Wiederholung und Prüfungssimulationen.
import { INTERVALL, plusTage, type Stand } from './lernen';

/** Tage von „neu gelernt“ bis „sicher“ (Fach 4), wenn alles gewusst wird */
export const TAGE_BIS_SICHER = INTERVALL[1] + INTERVALL[2] + INTERVALL[3];
/** Reserve am Ende: Wiederholen und Prüfungssimulation, keine neuen Fragen mehr */
export const RESERVE_TAGE = 7;
/** Zuschlag in Wochen: Wer nicht fast alles auf Anhieb weiß, braucht länger (Simulation in lernmodell.test.ts) */
export const PUFFER_WOCHEN = 1;
/** angenehmes Pensum, entspricht einer Lernrunde am Tag */
export const NEU_GEMUETLICH = 10;
/** mehr ist auf Dauer kaum zu schaffen */
export const NEU_MAX = 25;

/** Empfohlene Vorbereitungszeit in Wochen für so viele Fragen bei einer Lernrunde am Tag (mit Puffer). */
export function empfohleneWochen(fragen: number): number {
  return Math.ceil((Math.ceil(fragen / NEU_GEMUETLICH) + TAGE_BIS_SICHER + RESERVE_TAGE) / 7) + PUFFER_WOCHEN;
}

/** ganze Tage von `von` bis `bis` (JJJJ-MM-TT) */
export function tageBis(von: string, bis: string): number {
  const d = (t: string) => { const [j, m, x] = t.split('-').map(Number); return Date.UTC(j, m - 1, x); };
  return Math.round((d(bis) - d(von)) / 86_400_000);
}

export type PlanStatus = 'vorbei' | 'heute' | 'fertig' | 'gut' | 'knapp' | 'eng';

export interface Plan {
  status: PlanStatus;
  /** Tage bis zur Prüfung */
  tage: number;
  /** noch nie gelernte Fragen */
  neu: number;
  /** begonnen, aber noch nicht sicher */
  offen: number;
  /** empfohlene neue Fragen je Tag (0, wenn keine neuen mehr) */
  neuProTag: number;
  /** bis zu diesem Tag alle neuen Fragen einmal durchgehen (JJJJ-MM-TT) */
  neueBis: string;
}

/**
 * Pensum bis zum Termin. Neue Fragen verteilen sich auf die Tage vor der Schlussphase
 * (11 Tage bis „sicher“ + Reserve); ist dafür zu wenig Zeit, auf alle Tage bis zur Prüfung.
 */
export function lernplan(ids: string[], stand: Stand, heute: string, termin: string): Plan {
  const tage = tageBis(heute, termin);
  let neu = 0, offen = 0;
  for (const id of ids) {
    const s = stand[id];
    if (!s) neu++;
    else if (s.fach < 4) offen++;
  }
  const leer = { tage, neu, offen, neuProTag: 0, neueBis: heute };
  if (tage < 0) return { ...leer, status: 'vorbei' };
  if (tage === 0) return { ...leer, status: 'heute' };
  if (neu === 0) return { ...leer, status: 'fertig' };
  // genug Zeit: neue Fragen nur vor der Schlussphase; sonst bis kurz vor der Prüfung (2 Tage nur wiederholen)
  const vorSchluss = tage - TAGE_BIS_SICHER - RESERVE_TAGE;
  const lernTage = vorSchluss > 0 ? vorSchluss : Math.max(1, tage - 2);
  const neuProTag = Math.ceil(neu / lernTage);
  const neueBis = plusTage(heute, Math.ceil(neu / neuProTag) - 1);
  const status: PlanStatus = vorSchluss > 0 && neuProTag <= NEU_GEMUETLICH ? 'gut' : neuProTag <= NEU_MAX ? 'knapp' : 'eng';
  return { status, tage, neu, offen, neuProTag, neueBis };
}

/** Tagesziel passend zum Pensum: neue Fragen plus etwa gleich viele Wiederholungen, auf die wählbaren Stufen gerundet. */
export function passendesTagesziel(neuProTag: number, stufen: number[]): number {
  const bedarf = Math.max(5, neuProTag * 2);
  return stufen.find((s) => s >= bedarf) ?? stufen[stufen.length - 1];
}
