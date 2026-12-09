// Katalogfragen (Wortlaut des Fragenkatalogs, erzeugt mit tools/katalog_parse.py)
import daten from '../../katalog/fragen.json';
import { TEILE, teileFuer, type Teil, type Ziel } from './katalog';

export interface KatalogFrage {
  /** z. B. „B3-15“ */
  id: string;
  teil: Teil;
  nr: number;
  frage: string;
  /** Aufzählung im Katalog (Q-Gruppen, Abkürzungen) */
  liste?: { kuerzel: string; bedeutung: string }[];
}

export const QUELLE = daten.quelle;
export const FRAGEN = daten.fragen as KatalogFrage[];

const NACH_ID = new Map(FRAGEN.map((f) => [f.id, f]));

/** Nummer wie im Fragenkatalog des Fernmeldebüros: Abschnitt / laufende Nummer, z. B. „2.2 / 17“.
 *  (Über dem Technikteil für Klasse 3 und 4 steht im PDF irrtümlich „3.1.“; laut Gliederung ist es 3.2.) */
export function katalogNr(id: string): string {
  const f = NACH_ID.get(id);
  return f ? `${TEILE[f.teil].abschnitt} / ${String(f.nr).padStart(2, '0')}` : id;
}

export const fragenFuer = (ziel: Ziel): KatalogFrage[] => {
  const teile = new Set(teileFuer(ziel));
  return FRAGEN.filter((f) => teile.has(f.teil));
};
