// Spielerisches: Tagesserie, Erfahrungspunkte und Rang, QSL-Karten für abgeschlossene Themen.
import type { Karte } from './karten';
import { plusTage, type Stand } from './lernen';

export const XP = { einstufung: 10, richtig: 5, pruefung: 50 } as const;

/**
 * Tagesserie: aufeinanderfolgende Lerntage bis heute. Freundlich: Ein einzelner ausgelassener Tag unterbricht die
 * Serie nicht (er zählt nur nicht mit). Hat man heute noch nicht gelernt, zählt die Serie bis gestern weiter.
 */
export function serie(verlauf: Record<string, number>, heute: string): number {
  let t = verlauf[heute] ? heute : plusTage(heute, -1);
  if (!verlauf[t] && !verlauf[plusTage(t, -1)]) return 0;
  let n = 0;
  let luecke = false;
  for (let i = 0; i < 3660; i++) {
    if (verlauf[t]) { n++; luecke = false; }
    else if (luecke) break;
    else luecke = true;
    t = plusTage(t, -1);
  }
  return n;
}

export interface Rang { titel: string; ab: number; text: string }

export const RAENGE: Rang[] = [
  { titel: 'SWL', ab: 0, text: 'Short Wave Listener – du hörst schon mit.' },
  { titel: 'Prüfling', ab: 300, text: 'Du lernst regelmäßig.' },
  { titel: 'Kandidat', ab: 1500, text: 'Der Stoff sitzt immer besser.' },
];

/** „prüfungsreif“ gibt es nicht für Punkte, sondern nur, wenn das S-Meter in jedem Gegenstand S9+ zeigt. */
export const PRUEFUNGSREIF: Rang = { titel: 'prüfungsreif', ab: Infinity, text: 'S9+ in allen Prüfungsgegenständen.' };

export function rang(xp: number, reif: boolean): { rang: Rang; naechster: Rang | null } {
  if (reif) return { rang: PRUEFUNGSREIF, naechster: null };
  let r = RAENGE[0];
  for (const x of RAENGE) if (xp >= x.ab) r = x;
  const i = RAENGE.indexOf(r);
  return { rang: r, naechster: RAENGE[i + 1] ?? PRUEFUNGSREIF };
}

/** QSL-Karten: je eine für eine Gruppe von Themen. Statt eines Rufzeichens trägt jede Karte ein Kürzel – echte Präfixe sind alle vergeben. */
export interface QslSerie { id: string; titel: string; kuerzel: string; themen: string[] }

export const QSL_SERIEN: QslSerie[] = [
  { id: 'recht', titel: 'Recht und Behörde', kuerzel: 'LAW', themen: ['begriffe', 'behoerde', 'bewilligung', 'international', 'betrieb', 'frequenzen'] },
  { id: 'vorschriften', titel: 'Vorschriften', kuerzel: 'REG', themen: ['vorschriften'] },
  { id: 'betriebstechnik', titel: 'Betriebstechnik', kuerzel: 'QSO', themen: ['betriebstechnik', 'rufzeichen', 'relaisbetrieb', 'notfunk'] },
  { id: 'ausbreitung', titel: 'Wellenausbreitung', kuerzel: 'DX', themen: ['ausbreitung'] },
  { id: 'grundlagen', titel: 'Elektrotechnik', kuerzel: 'OHM', themen: ['grundlagen', 'bauteile', 'definitionen'] },
  { id: 'geraete', titel: 'Sender und Empfänger', kuerzel: 'RX', themen: ['sender-empfaenger', 'empfaenger', 'modulation'] },
  { id: 'antennen', titel: 'Antennen und Station', kuerzel: 'ANT', themen: ['antennen', 'station', 'stoerungen'] },
  { id: 'satellit', titel: 'Satellit und Digital', kuerzel: 'SAT', themen: ['satellit', 'digital'] },
];

/** Ab diesem Fach zählt eine Karte als sicher (wie in der Fortschrittsanzeige) */
export const SICHER_AB = 4;

export interface QslStand { serie: QslSerie; karten: number; sicher: number; fertig: boolean }

/** Stand je QSL-Serie für die Karten des Prüfungsziels; Serien ohne Karten (z. B. Recht bei 3→4) fallen weg. */
export function qslStand(karten: Karte[], stand: Stand): QslStand[] {
  return QSL_SERIEN.map((serie) => {
    const ks = karten.filter((k) => serie.themen.includes(k.thema));
    const sicher = ks.filter((k) => (stand[k.id]?.fach ?? 0) >= SICHER_AB).length;
    return { serie, karten: ks.length, sicher, fertig: ks.length > 0 && sicher === ks.length };
  }).filter((q) => q.karten > 0);
}

/** Themen, die keiner QSL-Serie zugeordnet sind (für einen Test, damit keine Karte vergessen wird) */
export const themenOhneQsl = (karten: Karte[]): string[] =>
  [...new Set(karten.map((k) => k.thema))].filter((t) => !QSL_SERIEN.some((s) => s.themen.includes(t)));
