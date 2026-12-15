// Spielerisches: Tagesserie, Erfahrungspunkte und Rang, QSL-Karten für abgeschlossene Themen.
import { plusTage, SICHER_FACH, type Stand } from './lernen';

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

/**
 * Ränge nach Erfahrungspunkten. Die Schwellen wachsen mit der Zahl der Katalogfragen des Prüfungsziels: Bis zur
 * Prüfung wird jede Frage etwa fünfmal eingestuft (rund 50 XP je Frage, siehe Simulation in lernmodell.test.ts).
 * Die Namen folgen dem echten Weg: mithören (SWL), Kurs, zur Prüfung antreten, prüfungsreif, sendebereit (QRV).
 * „Kursteilnehmer:in“ kommt nach der ersten Lernrunde, „Prüfungskandidat:in“ nach etwa einem Drittel bis zur Hälfte
 * der Vorbereitungszeit.
 */
export const RANG_STUFEN: { titel: string; ab: number; jeFrage: number; text: string }[] = [
  { titel: 'SWL', ab: 0, jeFrage: 0, text: 'Short Wave Listener – du hörst schon mit.' },
  { titel: 'Kursteilnehmer:in', ab: 100, jeFrage: 0, text: 'Du lernst regelmäßig.' },
  { titel: 'Prüfungskandidat:in', ab: 0, jeFrage: 25, text: 'Der Stoff sitzt immer besser.' },
];

/** Ränge mit Punkteschwelle für ein Prüfungsziel mit so vielen Katalogfragen */
export function raenge(fragen: number): Rang[] {
  return RANG_STUFEN.map((r) => ({ titel: r.titel, text: r.text, ab: r.ab + r.jeFrage * fragen }));
}

/** „prüfungsreif“ gibt es nicht für Punkte, sondern nur, wenn das S-Meter in jedem Gegenstand S9+ zeigt. */
export const PRUEFUNGSREIF: Rang = { titel: 'prüfungsreif', ab: Infinity, text: 'S9+ in allen Prüfungsgegenständen.' };

/** Letzter Rang: Prüfung bestanden – selbst eingetragen über „Bestanden!“ beim Prüfungstermin. */
export const QRV: Rang = { titel: 'QRV', ab: Infinity, text: 'Prüfung bestanden – du bist sendebereit. Viel Freude auf den Bändern!' };

export function rang(xp: number, reif: boolean, fragen: number, bestanden = false): { rang: Rang; naechster: Rang | null } {
  if (bestanden) return { rang: QRV, naechster: null };
  if (reif) return { rang: PRUEFUNGSREIF, naechster: null };
  const liste = raenge(fragen);
  let r = liste[0];
  for (const x of liste) if (xp >= x.ab) r = x;
  const i = liste.indexOf(r);
  return { rang: r, naechster: liste[i + 1] ?? PRUEFUNGSREIF };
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

/** Ab diesem Fach zählt eine Katalogfrage als sicher (wie in der Fortschrittsanzeige) */
export const SICHER_AB = SICHER_FACH;

export interface QslStand { serie: QslSerie; fragen: number; sicher: number; fertig: boolean }

type MitThema = { id: string; karte: { thema: string } };

/** Stand je QSL-Serie für die Katalogfragen des Prüfungsziels; Serien ohne Fragen (z. B. Recht bei 3→4) fallen weg. */
export function qslStand(einheiten: MitThema[], stand: Stand): QslStand[] {
  return QSL_SERIEN.map((serie) => {
    const es = einheiten.filter((e) => serie.themen.includes(e.karte.thema));
    const sicher = es.filter((e) => (stand[e.id]?.fach ?? 0) >= SICHER_AB).length;
    return { serie, fragen: es.length, sicher, fertig: es.length > 0 && sicher === es.length };
  }).filter((q) => q.fragen > 0);
}

/** Themen, die keiner QSL-Serie zugeordnet sind (für einen Test, damit keine Karte vergessen wird) */
export const themenOhneQsl = (karten: { thema: string }[]): string[] =>
  [...new Set(karten.map((k) => k.thema))].filter((t) => !QSL_SERIEN.some((s) => s.themen.includes(t)));
