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

/** Markdown der eigenen Lerninhalte nach HTML (Inhalte stammen aus dem Repository, nicht von Nutzern) */
export const md = (text: string): string => marked.parse(text, { async: false, gfm: true, breaks: false });
