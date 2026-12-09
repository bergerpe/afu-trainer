// Lernkarten aus inhalte/**/*.md: Kopfdaten (zwischen ---) und Abschnitte (## Überschrift).
// Das Format ist in inhalte/README.md beschrieben; tools/abdeckung.mjs prüft es beim Bauen.
import type { Gegenstand } from './katalog';

/** Eine Auswahlfrage fürs Schnellquiz (Abschnitt „## Quiz“) */
export interface QuizFrage {
  frage: string;
  richtig: string;
  falsch: string[];
  /** kurze Erklärung nach dem Antworten */
  erklaerung: string;
}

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
  /** eigener Text je Katalogfrage: „## Wozu? B14-10“, „## Hintergrund B14-10“ */
  wozuJe: Record<string, string>;
  hintergrundJe: Record<string, string>;
  merkhilfe: string;
  /** Auswahlfragen fürs Schnellquiz */
  quiz: QuizFrage[];
  /** offene fachliche Fragen für die Prüfung durch erfahrene Funkamateure – wird in der App nicht angezeigt */
  zuPruefen: string;
}

const JE: Record<string, string> = { 'Prüfungsantwort': 'frage', 'Wozu?': 'wozu', 'Hintergrund': 'hg' };

const ABSCHNITT: Record<string, keyof Karte> = {
  'Prüfungsantwort': 'antwort',
  'Wozu?': 'wozu',
  'Hintergrund': 'hintergrund',
  'Merkhilfe': 'merkhilfe',
  'Zu prüfen': 'zuPruefen',
  'Quiz': 'quiz',
};

/**
 * Quizfragen als Markdown-Liste:
 *   - Wie groß ist die Ablage bei 2-m-Relais?
 *     - [x] 600 kHz
 *     - [ ] 1,6 MHz
 *     > Erklärung (optional)
 */
export function parseQuiz(text: string): QuizFrage[] {
  const out: QuizFrage[] = [];
  for (const z of text.split(/\r?\n/)) {
    let m: RegExpMatchArray | null;
    if ((m = z.match(/^- (.+?)\s*$/))) out.push({ frage: m[1], richtig: '', falsch: [], erklaerung: '' });
    else if ((m = z.match(/^\s+- \[( |x)\] (.+?)\s*$/)) && out.length) {
      if (m[1] === 'x') out[out.length - 1].richtig = m[2];
      else out[out.length - 1].falsch.push(m[2]);
    } else if ((m = z.match(/^\s+> ?(.*?)\s*$/)) && out.length) {
      const q = out[out.length - 1];
      q.erklaerung = q.erklaerung ? `${q.erklaerung} ${m[1]}` : m[1];
    }
  }
  return out;
}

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
    antwort: '', antworten: {}, wozu: '', hintergrund: '', wozuJe: {}, hintergrundJe: {}, merkhilfe: '', zuPruefen: '', quiz: [],
  };
  let feld: string | null = null;
  const puffer: Record<string, string[]> = {};
  for (const z of k.rest.split(/\r?\n/)) {
    const h = z.match(/^##\s+(.+?)\s*$/);
    if (h) {
      // Abschnitt für eine bestimmte Katalogfrage: „## Prüfungsantwort B14-10“, „## Wozu? B14-10“, „## Hintergrund B14-10“
      const je = h[1].match(/^(Prüfungsantwort|Wozu\?|Hintergrund)\s+(\S+)$/);
      feld = je ? `${JE[je[1]]}:${je[2]}` : ABSCHNITT[h[1]] ?? null;
      if (feld) puffer[feld] = [];
      continue;
    }
    if (feld) puffer[feld].push(z);
  }
  for (const [f, zeilen] of Object.entries(puffer)) {
    const text = zeilen.join('\n').trim();
    if (f.startsWith('frage:')) karte.antworten[f.slice(6)] = text;
    else if (f.startsWith('wozu:')) karte.wozuJe[f.slice(5)] = text;
    else if (f.startsWith('hg:')) karte.hintergrundJe[f.slice(3)] = text;
    else if (f === 'quiz') karte.quiz = parseQuiz(text);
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
