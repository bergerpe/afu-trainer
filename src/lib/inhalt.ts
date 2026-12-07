// Gebündelte Lerninhalte und Hilfen, die mehrere Seiten brauchen
import { marked } from 'marked';
import { FRAGEN, fragenFuer, type KatalogFrage } from './fragen';
import { ladeKarten, type Karte } from './karten';
import { TEILE, type Gegenstand, type Ziel } from './katalog';
import { kartenFuer } from './lernen';

export const KARTEN: Karte[] = ladeKarten();

const fragenNachId = new Map(FRAGEN.map((f) => [f.id, f]));

export function kartenFuerZiel(ziel: Ziel): Karte[] {
  return kartenFuer(KARTEN, new Set(fragenFuer(ziel).map((f) => f.id)));
}

/** Katalogfragen einer Karte, die zum Ziel gehören (die erste ist die Hauptfrage) */
export function fragenDerKarte(k: Karte, ziel: Ziel): KatalogFrage[] {
  const erlaubt = new Set(fragenFuer(ziel).map((f) => f.id));
  return k.katalog.filter((id) => erlaubt.has(id)).map((id) => fragenNachId.get(id)!).filter(Boolean);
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
