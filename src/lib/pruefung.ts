// Prüfungssimulation wie beim Fernmeldebüro: je Prüfungsgegenstand 3 zufällige Katalogfragen der gewählten Klasse.
import type { KatalogFrage } from './fragen';
import type { Lerneinheit } from './inhalt';
import { gegenstaendeFuer, type Gegenstand, type Ziel } from './katalog';
import { mische, type Rng } from './zufall';

export const FRAGEN_JE_GEGENSTAND = 3;

export interface PruefFrage { frage: KatalogFrage; gegenstand: Gegenstand; einheit: Lerneinheit }

export type PruefBewertung = 'richtig' | 'teilweise' | 'falsch';
export const PUNKTE: Record<PruefBewertung, number> = { richtig: 1, teilweise: 0.5, falsch: 0 };

/** Fragen ziehen. Je Gegenstand Fragen verschiedener Lernkarten, damit nicht zweimal fast dasselbe gefragt wird. */
export function ziehePruefung(ziel: Ziel, einheiten: Lerneinheit[], rng: Rng = Math.random): PruefFrage[] {
  const out: PruefFrage[] = [];
  for (const g of gegenstaendeFuer(ziel)) {
    const benutzt = new Set<string>();
    for (const e of mische(einheiten.filter((e) => e.gegenstand === g), rng)) {
      if (benutzt.has(e.karte.id)) continue;
      benutzt.add(e.karte.id);
      out.push({ frage: e.frage, gegenstand: g, einheit: e });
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
