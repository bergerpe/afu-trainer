// Rückmeldungen der Vortester zu einzelnen Katalogfragen. Nur im versteckten Durchsicht-Modus sichtbar
// (Einstellungen → auf die Versionszeile tippen → Kennwort). Liegen nur auf diesem Gerät und werden als JSON per Mail
// an Peter geschickt. Das Kennwort versteckt die Funktion nur vor normalen Lernenden, es schützt nichts.
import { load, save } from './storage';

const KEY = 'rueckmeldung.v1';
export const KENNWORT = '5973';

export type Marke = 'passt' | 'zu-detailliert' | 'zu-einfach' | 'fehler' | 'unklar';

export const MARKEN: { id: Marke; titel: string }[] = [
  { id: 'passt', titel: 'Passt so' },
  { id: 'zu-detailliert', titel: 'Zu detailliert' },
  { id: 'zu-einfach', titel: 'Zu einfach' },
  { id: 'fehler', titel: 'Fachlich falsch' },
  { id: 'unklar', titel: 'Unklar formuliert' },
];
const MARKEN_IDS = new Set<string>(MARKEN.map((m) => m.id));

export interface Eintrag {
  /** Lernkarte, zu der die Frage gehört (zum Zeitpunkt der Rückmeldung) */
  karte: string;
  marken: Marke[];
  kommentar: string;
  /** ISO-Zeitpunkt der letzten Änderung */
  geaendert: string;
}

export interface Rueckmeldungen {
  /** Durchsicht-Modus eingeschaltet */
  aktiv: boolean;
  /** Name oder Rufzeichen des Testers (optional, kommt in den Export) */
  tester: string;
  /** Katalogfrage-ID → Rückmeldung */
  eintraege: Record<string, Eintrag>;
}

export function parseRueckmeldungen(raw: unknown): Rueckmeldungen {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const eintraege: Record<string, Eintrag> = {};
  if (r.eintraege && typeof r.eintraege === 'object') {
    for (const [id, v] of Object.entries(r.eintraege as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const e = v as Record<string, unknown>;
      const marken = Array.isArray(e.marken) ? (e.marken.filter((m) => MARKEN_IDS.has(m as string)) as Marke[]) : [];
      const kommentar = typeof e.kommentar === 'string' ? e.kommentar : '';
      if (!marken.length && !kommentar.trim()) continue;
      eintraege[id] = {
        karte: typeof e.karte === 'string' ? e.karte : '',
        marken,
        kommentar,
        geaendert: typeof e.geaendert === 'string' ? e.geaendert : '',
      };
    }
  }
  return { aktiv: r.aktiv === true, tester: typeof r.tester === 'string' ? r.tester : '', eintraege };
}

/** Marke umschalten. „Passt so“ schließt die Kritikpunkte aus und umgekehrt. Gibt die neuen Marken zurück. */
export function schalteMarke(marken: Marke[], m: Marke): Marke[] {
  if (marken.includes(m)) return marken.filter((x) => x !== m);
  if (m === 'passt') return ['passt'];
  return [...marken.filter((x) => x !== 'passt'), m];
}

export const rueckmeldung = $state<Rueckmeldungen>(parseRueckmeldungen(typeof window === 'undefined' ? null : load(KEY, null)));

/** Speichert bei jeder Änderung. Einmal in App.svelte aufrufen. */
export function persistRueckmeldung(): void {
  $effect(() => {
    save(KEY, $state.snapshot(rueckmeldung));
  });
}

export function freischalten(kennwort: string): boolean {
  if (kennwort.trim() !== KENNWORT) return false;
  rueckmeldung.aktiv = true;
  return true;
}

function setze(id: string, karte: string, marken: Marke[], kommentar: string) {
  if (!marken.length && !kommentar.trim()) {
    delete rueckmeldung.eintraege[id];
    return;
  }
  rueckmeldung.eintraege[id] = { karte, marken, kommentar, geaendert: new Date().toISOString() };
}

export function markiere(id: string, karte: string, m: Marke): void {
  const e = rueckmeldung.eintraege[id];
  setze(id, karte, schalteMarke(e?.marken ?? [], m), e?.kommentar ?? '');
}

export function kommentiere(id: string, karte: string, text: string): void {
  setze(id, karte, rueckmeldung.eintraege[id]?.marken ?? [], text);
}

export interface Export {
  app: 'AFU-Trainer';
  version: string;
  erstellt: string;
  tester: string;
  anzahl: number;
  rueckmeldungen: ({ frage: string; frageText: string } & Eintrag)[];
}

/** Exportdaten, sortiert nach Katalogreihenfolge (ordnung: Fragen-IDs in Katalogreihenfolge). */
export function exportDaten(r: Rueckmeldungen, version: string, frageText: (id: string) => string, ordnung: string[]): Export {
  const rang = new Map(ordnung.map((id, i) => [id, i]));
  const ids = Object.keys(r.eintraege).sort((a, b) => (rang.get(a) ?? 1e9) - (rang.get(b) ?? 1e9) || a.localeCompare(b));
  return {
    app: 'AFU-Trainer',
    version,
    erstellt: new Date().toISOString(),
    tester: r.tester.trim(),
    anzahl: ids.length,
    rueckmeldungen: ids.map((id) => ({ frage: id, frageText: frageText(id), ...r.eintraege[id] })),
  };
}
