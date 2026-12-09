// Aufbau der Prüfung nach dem „Fragenkatalog Amateurfunk 2009“ des Fernmeldebüros.
// Der Katalog hat je Prüfungsgegenstand eigene Teile; welche Teile gelten, hängt von der Bewilligungsklasse ab.

export type Gegenstand = 'recht' | 'betrieb' | 'technik';

/** Teile des Katalogs. Kürzel bilden die interne Fragen-Kennung, z. B. „B3-15“ (Speicher, Lernkarten).
 *  Angezeigt wird die Nummerierung des Katalogs: Abschnitt und laufende Nummer, z. B. „2.2 / 15“. */
export type Teil = 'R' | 'B14' | 'B3' | 'T34';

export const TEILE: Record<Teil, { gegenstand: Gegenstand; abschnitt: string; titel: string; fragen: number }> = {
  R: { gegenstand: 'recht', abschnitt: '1', titel: 'Rechtliche Bestimmungen (alle Klassen)', fragen: 61 },
  B14: { gegenstand: 'betrieb', abschnitt: '2.1', titel: 'Betrieb und Fertigkeiten – Klasse 1 und 4', fragen: 74 },
  B3: { gegenstand: 'betrieb', abschnitt: '2.2', titel: 'Betrieb und Fertigkeiten – Klasse 3', fragen: 38 },
  T34: { gegenstand: 'technik', abschnitt: '3.2', titel: 'Technische Grundlagen – Klasse 3 und 4', fragen: 56 },
};

export const GEGENSTAENDE: Record<Gegenstand, string> = {
  recht: 'Rechtliche Bestimmungen',
  betrieb: 'Betrieb und Fertigkeiten',
  technik: 'Technische Grundlagen',
};

/** Kurzform für enge Stellen (Tabellenköpfe, Schalter) */
export const KURZ: Record<Gegenstand, string> = { recht: 'Recht', betrieb: 'Betrieb', technik: 'Technik' };

/** Prüfungsziel. „3to4“: Ergänzungsprüfung von Klasse 3 auf 4 – nur Betrieb (Recht und Technik sind schon abgelegt). */
export type Ziel = '3' | '4' | '3to4';

export const ZIELE: Record<Ziel, { titel: string; text: string }> = {
  '4': {
    titel: 'Klasse 4',
    text: 'Kurzwelle (160 m, 80 m, 15 m, 10 m) und 2 m / 70 cm. Gilt als CEPT-Novizenlizenz auch im Ausland.',
  },
  '3': {
    titel: 'Klasse 3',
    text: 'Einsteigerklasse: 2 m und 70 cm, nur in Österreich.',
  },
  '3to4': {
    titel: 'Aufstockung 3 → 4',
    text: 'Du hast Klasse 3 und willst Klasse 4: geprüft wird nur Betrieb und Fertigkeiten.',
  },
};

export const STANDARD_ZIEL: Ziel = '4';

/** Rückmeldungen zu Lernkarten (Testphase): öffnet das eigene Mailprogramm, die App selbst sendet nichts. */
export const KONTAKT = 'peter@oe2pdr.org';

/** Fernmeldebüro: aktuelle Prüfungstermine und Anmeldung zur Amateurfunkprüfung (geprüft 2026-12-09) */
export const FB_TERMINE = 'https://www.fb.gv.at/Pruefungen/pruefungstermine.html';
export const FB_ANMELDUNG = 'https://www.fb.gv.at/Pruefungen/pruefungen-af.html';

/** Spenden über GitHub Sponsors – erst einschalten, wenn das Sponsors-Profil freigeschaltet ist */
export const SPENDEN_AKTIV = false;
export const SPENDEN_URL = 'https://github.com/sponsors/bergerpe';

/** Mail-Link „Prüfung geschafft!“ */
export function geschafftLink(klasse: string): string {
  const text = `Hallo Peter,\n\nich habe die Amateurfunkprüfung (${klasse}) bestanden!\n\nRufzeichen (falls schon bekannt): \n\nWas mir am AFU-Trainer geholfen hat / was fehlt: \n\n73`;
  return `mailto:${KONTAKT}?subject=${encodeURIComponent('Prüfung geschafft! (AFU-Trainer)')}&body=${encodeURIComponent(text)}`;
}

export function teileFuer(ziel: Ziel): Teil[] {
  switch (ziel) {
    case '4': return ['R', 'B14', 'T34'];
    case '3': return ['R', 'B3', 'T34'];
    case '3to4': return ['B14'];
  }
}

export function fragenAnzahl(ziel: Ziel): number {
  return teileFuer(ziel).reduce((n, t) => n + TEILE[t].fragen, 0);
}

/** Prüfungsgegenstände für das Ziel, in der Reihenfolge der Prüfung. */
export function gegenstaendeFuer(ziel: Ziel): Gegenstand[] {
  const g = new Set(teileFuer(ziel).map((t) => TEILE[t].gegenstand));
  return (['recht', 'betrieb', 'technik'] as const).filter((x) => g.has(x));
}
