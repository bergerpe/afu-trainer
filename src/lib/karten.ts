// Lernkarten aus inhalte/**/*.md: Kopfdaten (zwischen ---) und Abschnitte (## Überschrift).
// Das Format ist in inhalte/README.md beschrieben; tools/abdeckung.mjs prüft es beim Bauen.
import type { Gegenstand } from './katalog';

export interface Karte {
  id: string;
  katalog: string[];
  gegenstand: Gegenstand;
  thema: string;
  kernbegriffe: string[];
  quelle: string;
  status: 'entwurf' | 'geprueft';
  /** Markdown je Abschnitt. `antwort` gilt für alle Katalogfragen der Karte ohne eigene Antwort. */
  antwort: string;
  /** eigene Prüfungsantwort je Katalogfrage: Abschnitt „## Prüfungsantwort B14-10“ */
  antworten: Record<string, string>;
  wozu: string;
  hintergrund: string;
  merkhilfe: string;
  /** offene fachliche Fragen für die Prüfung durch erfahrene Funkamateure – wird in der App nicht angezeigt */
  zuPruefen: string;
}

const ABSCHNITT: Record<string, keyof Karte> = {
  'Prüfungsantwort': 'antwort',
  'Wozu?': 'wozu',
  'Hintergrund': 'hintergrund',
  'Merkhilfe': 'merkhilfe',
  'Zu prüfen': 'zuPruefen',
};

export function kopfdaten(text: string): { daten: Record<string, string | string[]>; rest: string } | null {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const daten: Record<string, string | string[]> = {};
  for (const z of m[1].split(/\r?\n/)) {
    const k = z.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
    if (!k) continue;
    const v = k[2];
    daten[k[1]] = v.startsWith('[') ? splitListe(v.slice(1, -1)) : v;
  }
  return { daten, rest: text.slice(m[0].length) };
}

/** Liste „a, b, 7,6 MHz“: Komma trennt nur, wenn danach ein Leerzeichen folgt (Dezimalkomma bleibt). */
function splitListe(s: string): string[] {
  return s.split(/,\s+/).map((x) => x.trim()).filter(Boolean);
}

export function parseKarte(text: string): Karte {
  const k = kopfdaten(text);
  if (!k) throw new Error('Lernkarte ohne Kopfdaten');
  const d = k.daten;
  const liste = (x: unknown) => (Array.isArray(x) ? x : x ? [String(x)] : []);
  const karte: Karte = {
    id: String(d.id ?? ''),
    katalog: liste(d.katalog),
    gegenstand: d.gegenstand as Gegenstand,
    thema: String(d.thema ?? ''),
    kernbegriffe: liste(d.kernbegriffe),
    quelle: String(d.quelle ?? ''),
    status: d.status === 'geprueft' ? 'geprueft' : 'entwurf',
    antwort: '', antworten: {}, wozu: '', hintergrund: '', merkhilfe: '', zuPruefen: '',
  };
  let feld: string | null = null;
  const puffer: Record<string, string[]> = {};
  for (const z of k.rest.split(/\r?\n/)) {
    const h = z.match(/^##\s+(.+?)\s*$/);
    if (h) {
      const je = h[1].match(/^Prüfungsantwort\s+(\S+)$/);
      feld = je ? `frage:${je[1]}` : ABSCHNITT[h[1]] ?? null;
      if (feld) puffer[feld] = [];
      continue;
    }
    if (feld) puffer[feld].push(z);
  }
  for (const [f, zeilen] of Object.entries(puffer)) {
    const text = zeilen.join('\n').trim();
    if (f.startsWith('frage:')) karte.antworten[f.slice(6)] = text;
    else (karte as unknown as Record<string, string>)[f] = text;
  }
  return karte;
}

/** Alle Karten aus inhalte/ (beim Bauen eingebunden) */
export function ladeKarten(): Karte[] {
  const dateien = import.meta.glob('/inhalte/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
  return Object.entries(dateien)
    .filter(([pfad]) => !pfad.endsWith('/README.md'))
    .map(([, text]) => parseKarte(text))
    .sort((a, b) => a.id.localeCompare(b.id));
}
