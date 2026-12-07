// Katalogfragen (Wortlaut des Fragenkatalogs, erzeugt mit tools/katalog_parse.py)
import daten from '../../katalog/fragen.json';
import { teileFuer, type Teil, type Ziel } from './katalog';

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

export const fragenFuer = (ziel: Ziel): KatalogFrage[] => {
  const teile = new Set(teileFuer(ziel));
  return FRAGEN.filter((f) => teile.has(f.teil));
};
