// Schnellquiz und Minispiele: Auswahlaufgaben, die aus Lernkarten und festen Daten erzeugt werden.
import { FRAGEN } from './fragen';
import type { Lerneinheit } from './inhalt';
import { KURZ, type Ziel } from './katalog';
import { mische, waehle, type Rng } from './zufall';

export interface Aufgabe {
  /** kleine Überschrift, z. B. „Welcher Begriff gehört zur Antwort?“ */
  art: string;
  frage: string;
  optionen: string[];
  richtig: number;
  /** kurze Erklärung nach dem Antworten */
  erklaerung?: string;
}

export type Generator = (rng: Rng) => Aufgabe;

/** Aufgabe aus richtiger Antwort und Ablenkern bauen (gemischt, ohne Doppelte) */
export function aufgabe(art: string, frage: string, richtig: string, falsch: string[], rng: Rng, erklaerung?: string): Aufgabe {
  const andere = [...new Set(falsch.filter((f) => f !== richtig))].slice(0, 3);
  const optionen = mische([richtig, ...andere], rng);
  return { art, frage, optionen, richtig: optionen.indexOf(richtig), erklaerung };
}


// ---------- Schnellquiz aus den Lernkarten ----------

/**
 * Wissensfragen, die zu jeder Lernkarte eigens geschrieben sind (Abschnitt „## Quiz“): eine richtige Antwort und
 * Ablenker, die sicher falsch sind. Die Aufgaben kommen in zufälliger Reihenfolge, keine zweimal, bevor alle dran waren.
 */
export function kartenQuiz(einheiten: Lerneinheit[]): Generator {
  const karten = [...new Map(einheiten.map((e) => [e.karte.id, e])).values()];
  const alle = karten.flatMap((e) => e.karte.quiz.filter((q) => q.richtig && q.falsch.length).map((q) => ({ q, e })));
  let stapel: typeof alle = [];
  return (rng) => {
    if (!stapel.length) stapel = mische(alle, rng);
    const { q, e } = stapel.pop()!;
    return aufgabe(KURZ[e.gegenstand], q.frage, q.richtig, mische(q.falsch, rng), rng, q.erklaerung || undefined);
  };
}

// ---------- Buchstabieralphabet ----------

export const ALPHABET: Record<string, string> = {
  A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India',
  J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-Ray', Y: 'Yankee', Z: 'Zulu',
};
export const ZIFFERN = ['Null', 'Eins', 'Zwo', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'];
/** Häufige Falschschreibungen – gute Ablenker */
const FALSCH_GESCHRIEBEN: Record<string, string> = { A: 'Alpha', J: 'Juliet', X: 'Xray', W: 'Whisky', O: 'Oskar' };

/** Umlaute werden aufgelöst buchstabiert (Ä = Alfa Echo), ß als zwei S */
const UMLAUT: Record<string, string> = { ä: 'AE', ö: 'OE', ü: 'UE', ß: 'SS' };

export function buchstabieren(t: string): string {
  return [...t.replace(/[äöüß]/gi, (c) => UMLAUT[c.toLowerCase()]).toUpperCase()]
    .map((c) => (/\d/.test(c) ? ZIFFERN[+c] : ALPHABET[c] ?? c)).join(' ');
}

/** Kurze Ortsnamen aus Österreich und der Nachbarschaft – auch mit Umlauten */
export const ORTE = [
  'Wien', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Villach', 'Bregenz', 'Krems', 'Steyr', 'Wels',
  'Lienz', 'Hallein', 'Leoben', 'Melk', 'Bludenz', 'Zwettl', 'Gmünd', 'Mödling', 'Bruck', 'Kufstein', 'Imst',
  'Tulln', 'Baden', 'Passau', 'Bozen', 'Brünn', 'Zürich', 'Laibach', 'Triest',
];

/** Zufälliger Maidenhead-Locator in Mitteleuropa (Großfeld JN, JO, IN oder KN), z. B. „JN67MT“ */
export function zufallsLocator(rng: Rng): string {
  const gross = waehle(['JN', 'JN', 'JN', 'JO', 'IN', 'KN'], rng);
  const ziffer = () => String(Math.floor(rng() * 10));
  const klein = () => String.fromCharCode(65 + Math.floor(rng() * 24)); // A–X
  return gross + ziffer() + ziffer() + klein() + klein();
}

/** Ablenker: dieselbe Buchstabierung, aber an einer Buchstabenstelle ein falsches oder falsch geschriebenes Wort */
function falscheVarianten(richtig: string, rng: Rng): string[] {
  const w = richtig.split(' ');
  const stellen = w.map((x, i) => (Object.values(ALPHABET).includes(x) ? i : -1)).filter((i) => i >= 0);
  const buchstaben = Object.keys(ALPHABET);
  return Array.from({ length: 8 }, () => {
    const pos = waehle(stellen, rng);
    const c = buchstaben.find((b) => ALPHABET[b] === w[pos])!;
    const ersatz = FALSCH_GESCHRIEBEN[c] && rng() < 0.5 ? FALSCH_GESCHRIEBEN[c] : ALPHABET[waehle(buchstaben.filter((x) => x !== c), rng)];
    const v = [...w];
    v[pos] = ersatz;
    return v.join(' ');
  });
}

export const buchstabierSpiel: Generator = (rng) => {
  const buchstaben = Object.keys(ALPHABET);
  const r = rng();
  if (r < 0.25) {
    const b = waehle(buchstaben, rng);
    const falsch = mische(buchstaben.filter((x) => x !== b), rng).map((x) => ALPHABET[x]);
    if (FALSCH_GESCHRIEBEN[b]) falsch.unshift(FALSCH_GESCHRIEBEN[b]);
    return aufgabe('Wie wird dieser Buchstabe gesprochen?', b, ALPHABET[b], falsch, rng);
  }
  if (r < 0.5) {
    // Ein erfundenes Rufzeichen
    const ruf = `OE${Math.floor(rng() * 9) + 1}${Array.from({ length: 3 }, () => waehle(buchstaben, rng)).join('')}`;
    const richtig = buchstabieren(ruf);
    return aufgabe('Wie buchstabierst du dieses Rufzeichen?', ruf, richtig, falscheVarianten(richtig, rng), rng);
  }
  if (r < 0.75) {
    const loc = zufallsLocator(rng);
    const richtig = buchstabieren(loc);
    return aufgabe('Wie buchstabierst du diesen Locator?', loc, richtig, falscheVarianten(richtig, rng), rng,
      'Locator werden wie Rufzeichen Zeichen für Zeichen buchstabiert, Ziffern auf Deutsch („Zwo“).');
  }
  const ort = waehle(ORTE, rng);
  const richtig = buchstabieren(ort);
  return aufgabe('Wie buchstabierst du diesen Ortsnamen?', ort, richtig, falscheVarianten(richtig, rng), rng,
    /[äöü]/i.test(ort) ? 'Umlaute werden aufgelöst: Ä = Alfa Echo, Ö = Oscar Echo, Ü = Uniform Echo.' : undefined);
};

// ---------- Q-Gruppen und Abkürzungen ----------

const kurz = (s: string) => s.replace(/\s*\(.*$/, '').replace(/^engl\.?\s*/, '').trim();

export const ABKUERZUNGEN: { kuerzel: string; bedeutung: string }[] = [
  ...FRAGEN.filter((f) => f.id === 'B14-03' || f.id === 'B14-42').flatMap((f) => f.liste ?? [])
    .filter((e) => e.kuerzel !== 'RST')
    .map((e) => ({ kuerzel: e.kuerzel, bedeutung: kurz(e.bedeutung) })),
  { kuerzel: '73', bedeutung: 'viele Grüße' },
  { kuerzel: '55', bedeutung: 'viel Erfolg' },
  { kuerzel: '88', bedeutung: 'Liebe und Küsse' },
];

export const abkuerzungsSpiel: Generator = (rng) => {
  const e = waehle(ABKUERZUNGEN, rng);
  const andere = mische(ABKUERZUNGEN.filter((x) => x.kuerzel !== e.kuerzel), rng);
  if (rng() < 0.7) return aufgabe('Was bedeutet …', e.kuerzel, e.bedeutung, andere.map((x) => x.bedeutung), rng);
  return aufgabe('Welche Abkürzung bedeutet …', `„${e.bedeutung}“`, e.kuerzel, andere.map((x) => x.kuerzel), rng);
};

// ---------- Landeskenner ----------

export const LANDESKENNER: [string, string][] = [
  ['Österreich', 'OE'], ['Deutschland', 'DL'], ['Schweiz', 'HB9'], ['Liechtenstein', 'HB0'], ['Italien', 'I'],
  ['Slowenien', 'S5'], ['Ungarn', 'HA'], ['Slowakei', 'OM'], ['Tschechien', 'OK'], ['Frankreich', 'F'],
  ['England', 'G'], ['Spanien', 'EA'], ['Polen', 'SP'], ['Niederlande', 'PA'], ['Belgien', 'ON'], ['Kroatien', '9A'],
  ['Schweden', 'SM'], ['Japan', 'JA'], ['Australien', 'VK'], ['USA', 'W'],
];

export const landeskennerSpiel: Generator = (rng) => {
  const [land, kenner] = waehle(LANDESKENNER, rng);
  const andere = mische(LANDESKENNER.filter(([l]) => l !== land), rng);
  if (rng() < 0.6) return aufgabe('Welcher Landeskenner gehört zu …', land, kenner, andere.map(([, k]) => k), rng);
  return aufgabe('Aus welchem Land kommt eine Station mit …', kenner, land, andere.map(([l]) => l), rng);
};

// ---------- Bandgrenzen ----------

export interface Band { name: string; von: number; bis: number }
/** Sendebereiche in MHz (FNV 2013 Anlage 4) */
export const BAENDER_KL3: Band[] = [{ name: '2 m', von: 144, bis: 146 }, { name: '70 cm', von: 430, bis: 439.1 }];
export const BAENDER_KL4: Band[] = [
  { name: '160 m', von: 1.81, bis: 2.0 }, { name: '80 m', von: 3.5, bis: 3.8 }, { name: '15 m', von: 21.0, bis: 21.45 },
  { name: '10 m', von: 28.0, bis: 29.7 }, ...BAENDER_KL3,
];
/** Verlockende Frequenzen außerhalb der eigenen Bänder, mit Begründung */
const DANEBEN: { f: number; warum: string; nurKl3?: boolean }[] = [
  { f: 7.1, warum: '40 m gibt es nur mit Klasse 1.' },
  { f: 14.2, warum: '20 m gibt es nur mit Klasse 1.' },
  { f: 3.85, warum: '80 m endet in Österreich bei 3,8 MHz (in Amerika bis 4 MHz).' },
  { f: 29.75, warum: 'Das 10-m-Band endet bei 29,7 MHz.' },
  { f: 1.8, warum: '160 m beginnt erst bei 1,81 MHz.' },
  { f: 50.15, warum: '6 m gibt es nur mit Klasse 1.' },
  { f: 146.5, warum: 'Das 2-m-Band endet bei 146 MHz.' },
  { f: 439.5, warum: '439,1–440 MHz ist nur Empfang.' },
  { f: 1296.2, warum: '23 cm gibt es nur mit Klasse 1.' },
  { f: 3.65, warum: '80 m gibt es erst ab Klasse 4.', nurKl3: true },
  { f: 28.5, warum: '10 m gibt es erst ab Klasse 4.', nurKl3: true },
];

export const fmtMHz = (f: number) => `${f.toLocaleString('de-AT', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} MHz`;

export function bandFuer(f: number, baender: Band[]): Band | undefined {
  return baender.find((b) => f >= b.von && f <= b.bis);
}

export function bandSpiel(ziel: Ziel): Generator {
  const kl3 = ziel === '3';
  const baender = kl3 ? BAENDER_KL3 : BAENDER_KL4;
  const NEIN = 'nicht erlaubt';
  const optionen = [...baender.map((b) => b.name), NEIN];
  const klasse = kl3 ? 'Klasse 3' : 'Klasse 4';
  return (rng) => {
    let f: number, richtig: string, erklaerung: string;
    if (rng() < 0.65) {
      const b = waehle(baender, rng);
      // auf 5 kHz gerundet, mit etwas Abstand zu den Grenzen
      const rand = (b.bis - b.von) * 0.05;
      f = Math.round((b.von + rand + rng() * (b.bis - b.von - 2 * rand)) * 200) / 200;
      richtig = b.name;
      erklaerung = `${b.name}: ${fmtMHz(b.von)} bis ${fmtMHz(b.bis)}.`;
    } else {
      const d = waehle(DANEBEN.filter((x) => kl3 || !x.nurKl3), rng);
      f = d.f; richtig = NEIN; erklaerung = d.warum;
    }
    // Für Klasse 3 gibt es nur drei Antworten; die Reihenfolge bleibt fest, das ist leichter zu tippen
    return { art: `Darfst du mit ${klasse} hier senden?`, frage: fmtMHz(f), optionen, richtig: optionen.indexOf(richtig), erklaerung };
  };
}

// ---------- Dezibel und Strahlungsleistung ----------

export const DB_FAKTOR: [number, string][] = [
  [3, '×2'], [6, '×4'], [10, '×10'], [13, '×20'], [20, '×100'], [30, '×1000'], [-3, '×0,5'], [-6, '×0,25'], [-10, '×0,1'],
];
const FAKTOR: Record<number, number> = { 0: 1, 3: 2, 6: 4, 10: 10 };
const zahl = (n: number) => n.toLocaleString('de-AT');

export const dezibelSpiel: Generator = (rng) => {
  if (rng() < 0.5) {
    const [db, f] = waehle(DB_FAKTOR, rng);
    const vz = db > 0 ? `+${db}` : `${db}`.replace('-', '−');
    return aufgabe('Welcher Leistungsfaktor ist das?', `${vz} dB`, f, mische(DB_FAKTOR.filter(([d]) => d !== db), rng).map(([, x]) => x), rng,
      '3 dB = doppelte Leistung, 10 dB = zehnfache Leistung; Minus heißt geteilt.');
  }
  const p = waehle([5, 10, 25, 50, 100], rng);
  const [kabel, antenne] = waehle<[number, number]>([[-3, 3], [-3, 6], [-3, 9], [-3, 13], [-1, 4], [0, 3], [0, 6], [0, 10]], rng);
  const netto = kabel + antenne;
  const erp = p * FAKTOR[netto];
  const falsch = [p, p * 2, p * 4, p * 10, p * 0.5, p + antenne, p * 20].map((w) => `${zahl(w)} W`);
  return aufgabe('Wie groß ist die Strahlungsleistung (ERP)?',
    `Sender ${p} W, Kabel ${kabel ? `−${-kabel}` : '0'} dB, Antenne +${antenne} dBd`,
    `${zahl(erp)} W`, mische(falsch, rng), rng,
    `${kabel || 0} dB + ${antenne} dB = ${netto} dB → ×${zahl(FAKTOR[netto])} → ${zahl(erp)} W ERP.`);
};
