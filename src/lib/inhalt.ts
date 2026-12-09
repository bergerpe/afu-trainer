// Gebündelte Lerninhalte und Hilfen, die mehrere Seiten brauchen
import { marked } from 'marked';
import { FRAGEN, fragenFuer, type KatalogFrage } from './fragen';
import { ladeKarten, type Karte } from './karten';
import { TEILE, type Gegenstand, type Ziel } from './katalog';
import { kartenFuer } from './lernen';

export const KARTEN: Karte[] = ladeKarten();

export function kartenFuerZiel(ziel: Ziel): Karte[] {
  return kartenFuer(KARTEN, new Set(fragenFuer(ziel).map((f) => f.id)));
}

/**
 * Gelernt wird je Katalogfrage: Frage, ihre eigene Prüfungsantwort, Wozu und Hintergrund; Merkhilfe, Quelle und
 * Quiz teilen sich die Fragen einer Lernkarte. `id` ist die Katalognummer.
 */
export interface Lerneinheit {
  id: string;
  frage: KatalogFrage;
  gegenstand: Gegenstand;
  karte: Karte;
  /** Markdown der Prüfungsantwort genau auf diese Frage */
  antwort: string;
  /** „Wozu brauche ich das?“ und Hintergrund zu dieser Frage */
  wozu: string;
  hintergrund: string;
}

export type Gebiet = Gegenstand | 'alle';

/** Prüfungsantwort einer Karte für eine bestimmte Katalogfrage */
export const antwortFuer = (k: Karte, frageId: string): string => k.antworten[frageId] ?? k.antwort;

/** Alle Lerneinheiten in Katalogreihenfolge (Katalogfragen ohne Lernkarte fehlen) */
export const EINHEITEN: Lerneinheit[] = FRAGEN.flatMap((frage) => {
  const karte = KARTEN.find((k) => k.katalog[0] === frage.id) ?? KARTEN.find((k) => k.katalog.includes(frage.id));
  return karte ? [{
    id: frage.id, frage, gegenstand: TEILE[frage.teil].gegenstand, karte, antwort: antwortFuer(karte, frage.id),
    wozu: karte.wozuJe[frage.id] ?? karte.wozu, hintergrund: karte.hintergrundJe[frage.id] ?? karte.hintergrund,
  }] : [];
});

const einheitNachId = new Map(EINHEITEN.map((e) => [e.id, e]));
export const einheit = (id: string): Lerneinheit | undefined => einheitNachId.get(id);

/**
 * Lerneinheiten des Ziels, wahlweise nur eines Prüfungsgegenstands. Bei „alle“ wechseln sich die Gegenstände ab,
 * damit eine Runde neuer Fragen nicht nur aus Recht besteht.
 */
export function einheitenFuer(ziel: Ziel, gebiet: Gebiet = 'alle'): Lerneinheit[] {
  const ids = new Set(fragenFuer(ziel).map((f) => f.id));
  const alle = EINHEITEN.filter((e) => ids.has(e.id));
  if (gebiet !== 'alle') return alle.filter((e) => e.gegenstand === gebiet);
  const je = (['recht', 'betrieb', 'technik'] as Gegenstand[]).map((g) => alle.filter((e) => e.gegenstand === g)).filter((l) => l.length);
  const out: Lerneinheit[] = [];
  for (let i = 0; out.length < alle.length; i++) for (const l of je) if (l[i]) out.push(l[i]);
  return out;
}

export function katalogMitGegenstand(ziel: Ziel): { id: string; gegenstand: Gegenstand }[] {
  return fragenFuer(ziel).map((f) => ({ id: f.id, gegenstand: TEILE[f.teil].gegenstand }));
}

// Abbildungen: SVG-Dateien in inhalte/bilder/, eingebettet (nicht als <img>), damit sie die Farben der App
// übernehmen – auch im dunklen Modus. In einer Karte: eine eigene Zeile `::bild name | Bildunterschrift`.
const BILDER = Object.fromEntries(
  Object.entries(import.meta.glob('/inhalte/bilder/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>)
    .map(([pfad, svg]) => [pfad.split('/').pop()!.replace(/\.svg$/, ''), svg]),
);

function bilder(text: string): string {
  return text.replace(/^::bild\s+([\w-]+)\s*(?:\|\s*(.*))?$/gm, (_, name: string, unterschrift?: string) => {
    const svg = BILDER[name];
    if (!svg) return `*(Abbildung „${name}“ fehlt)*`;
    const cap = unterschrift ? `<figcaption>${marked.parseInline(unterschrift, { async: false })}</figcaption>` : '';
    // in eine Zeile: Leerzeilen im SVG würden den HTML-Block für Markdown beenden
    const eingebettet = svg.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/\s*\n\s*/g, ' ').trim();
    return `<figure class="abb">${eingebettet}${cap}</figure>\n`;
  });
}

/** Markdown der eigenen Lerninhalte nach HTML (Inhalte stammen aus dem Repository, nicht von Nutzern) */
export const md = (text: string): string => marked.parse(bilder(text), { async: false, gfm: true, breaks: false });
