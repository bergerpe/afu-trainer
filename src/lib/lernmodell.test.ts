// Simulation: Lernende folgen dem empfohlenen Plan (eine Lernrunde am Tag, wie die App sie zusammenstellt) und
// stufen sich mit einer festen Trefferquote ein. Geprüft wird, ob S9+ (prüfungsreif) bis zum empfohlenen
// Prüfungstag erreichbar ist und die Ränge in sinnvollen Abständen kommen.
import { describe, expect, it } from 'vitest';
import { bewerte, lernstand, plusTage, runde, type Bewertung, type Stand } from './lernen';
import { empfohleneWochen } from './plan';
import { fragenFuer } from './fragen';
import { TEILE, type Ziel } from './katalog';
import { rang } from './spiel';

const NEU_JE_RUNDE = 10; // wie in Lernen.svelte

function zufall(seed: number) { return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32); }

/** [P(gewusst), P(teilweise)] je Fach */
const TYPEN: Record<string, (fach: number) => [number, number]> = {
  perfekt: () => [1, 0],
  gut: (f) => [f === 0 ? 0.6 : 0.85 + f * 0.02, 0.08],
};

function simuliere(ziel: Ziel, typ: (fach: number) => [number, number], pausen: number) {
  const katalog = fragenFuer(ziel).map((f) => ({ id: f.id, gegenstand: TEILE[f.teil].gegenstand }));
  const r = zufall(7);
  const pruefung = empfohleneWochen(katalog.length) * 7;
  const stand: Stand = {};
  let xp = 0;
  const rangAb: Record<string, number> = {};
  for (let d = 0; d <= pruefung; d++) {
    const heute = plusTage('2027-01-04', d);
    if (d > 0 && r() < pausen) continue;
    const q = runde(katalog, stand, heute, NEU_JE_RUNDE).map((k) => k.id);
    const nochmal = new Map<string, number>();
    for (let i = 0; i < q.length; i++) {
      const [pg, pt] = typ(stand[q[i]]?.fach ?? 0);
      const x = r();
      const b: Bewertung = x < pg ? 'gewusst' : x < pg + pt ? 'teilweise' : 'nicht';
      stand[q[i]] = bewerte(stand[q[i]], b, heute);
      xp += 10;
      if (b === 'nicht' && (nochmal.get(q[i]) ?? 0) < 2) { nochmal.set(q[i], (nochmal.get(q[i]) ?? 0) + 1); q.push(q[i]); }
    }
    const ls = lernstand(katalog, stand);
    const reif = katalog.every((f) => ls[f.gegenstand] >= 1);
    rangAb[rang(xp, reif, katalog.length).rang.titel] ??= d;
  }
  return { pruefung, rangAb };
}

describe('Lernmodell (Simulation)', () => {
  for (const ziel of ['4', '3', '3to4'] as Ziel[]) {
    for (const [name, typ] of Object.entries(TYPEN)) {
      for (const pausen of [0, 0.15]) {
        it(`Ziel ${ziel}, ${name}, ${pausen * 100} % Pausentage: S9+ bis zur Prüfung`, () => {
          const { pruefung, rangAb } = simuliere(ziel, typ, pausen);
          expect(rangAb['prüfungsreif']).toBeLessThanOrEqual(pruefung);
          expect(rangAb['Kursteilnehmer:in']).toBeLessThanOrEqual(1);
          // Prüfungskandidat:in ungefähr nach der halben Zeit, sicher vor „prüfungsreif“
          expect(rangAb['Prüfungskandidat:in']).toBeGreaterThan(pruefung * 0.15);
          expect(rangAb['Prüfungskandidat:in']).toBeLessThan(rangAb['prüfungsreif']);
        });
      }
    }
  }
});
