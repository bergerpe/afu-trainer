// Prüfungssimulation wie beim Fernmeldebüro: je Prüfungsgegenstand 3 zufällige Katalogfragen der gewählten Klasse.
import type { KatalogFrage } from './fragen';
import { gegenstaendeFuer, TEILE, type Gegenstand, type Ziel } from './katalog';
import type { Karte } from './karten';
import { mische, type Rng } from './zufall';

export const FRAGEN_JE_GEGENSTAND = 3;

export interface PruefFrage { frage: KatalogFrage; gegenstand: Gegenstand; karte: Karte }

export type PruefBewertung = 'richtig' | 'teilweise' | 'falsch';
export const PUNKTE: Record<PruefBewertung, number> = { richtig: 1, teilweise: 0.5, falsch: 0 };

/** Fragen ziehen. Je Gegenstand verschiedene Lernkarten, damit nicht zweimal dasselbe gefragt wird. */
export function ziehePruefung(ziel: Ziel, fragen: KatalogFrage[], karten: Karte[], rng: Rng = Math.random): PruefFrage[] {
  const karteZu = new Map<string, Karte>();
  for (const k of karten) for (const id of k.katalog) if (!karteZu.has(id)) karteZu.set(id, k);
  const out: PruefFrage[] = [];
  for (const g of gegenstaendeFuer(ziel)) {
    const benutzt = new Set<string>();
    for (const f of mische(fragen.filter((f) => TEILE[f.teil].gegenstand === g), rng)) {
      const k = karteZu.get(f.id);
      if (!k || benutzt.has(k.id)) continue;
      benutzt.add(k.id);
      out.push({ frage: f, gegenstand: g, karte: k });
      if (benutzt.size === FRAGEN_JE_GEGENSTAND) break;
    }
  }
  return out;
}

export interface PruefErgebnis {
  datum: string;
  ziel: Ziel;
  /** Punkte je Gegenstand (richtig 1, teilweise ½) bei 3 Fragen */
  punkte: Partial<Record<Gegenstand, number>>;
}

export function auswerten(fragen: PruefFrage[], bewertungen: PruefBewertung[]): Partial<Record<Gegenstand, number>> {
  const p: Partial<Record<Gegenstand, number>> = {};
  fragen.forEach((f, i) => { p[f.gegenstand] = (p[f.gegenstand] ?? 0) + PUNKTE[bewertungen[i] ?? 'falsch']; });
  return p;
}

/**
 * Einschätzung je Gegenstand. Eine offizielle Bestehensregel ist nicht veröffentlicht (siehe docs/offene-fragen.md);
 * der Trainer nennt deshalb nur „gut vorbereitet“ ab 2,5 von 3 Punkten und „noch üben“ unter 2.
 */
export function einschaetzung(punkte: number): 'gut' | 'knapp' | 'ueben' {
  return punkte >= 2.5 ? 'gut' : punkte >= 2 ? 'knapp' : 'ueben';
}
