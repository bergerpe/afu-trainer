import { describe, expect, it } from 'vitest';
import { ABKUERZUNGEN, abkuerzungsSpiel, bandFuer, BAENDER_KL4, bandSpiel, buchstabieren, buchstabierSpiel, dezibelSpiel, kartenQuiz, landeskennerSpiel, type Generator } from './quiz';
import { fragenDerKarte, kartenFuerZiel } from './inhalt';
import { seeded } from './zufall';

function pruefeGenerator(g: Generator, n = 300) {
  const rng = seeded(42);
  for (let i = 0; i < n; i++) {
    const a = g(rng);
    expect(a.optionen.length).toBeGreaterThanOrEqual(2);
    expect(new Set(a.optionen).size).toBe(a.optionen.length);
    expect(a.richtig).toBeGreaterThanOrEqual(0);
    expect(a.optionen[a.richtig]).toBeTruthy();
  }
}

describe('Aufgabengeneratoren', () => {
  it('liefern gültige Aufgaben mit genau einer richtigen, eindeutigen Antwort', () => {
    const karten = kartenFuerZiel('4');
    pruefeGenerator(kartenQuiz(karten, (k) => fragenDerKarte(k, '4')[0]));
    pruefeGenerator(buchstabierSpiel);
    pruefeGenerator(abkuerzungsSpiel);
    pruefeGenerator(landeskennerSpiel);
    pruefeGenerator(bandSpiel('3'));
    pruefeGenerator(bandSpiel('4'));
    pruefeGenerator(dezibelSpiel);
  });
  it('Kartenquiz: Ablenker gehören nicht zu den Kernbegriffen der Karte', () => {
    const karten = kartenFuerZiel('4');
    const g = kartenQuiz(karten, (k) => fragenDerKarte(k, '4')[0]);
    const rng = seeded(1);
    for (let i = 0; i < 200; i++) {
      const a = g(rng);
      if (a.art.startsWith('Welcher Begriff')) {
        const k = karten.find((x) => fragenDerKarte(x, '4')[0]?.frage === a.frage)!;
        const eigene = k.kernbegriffe.map((b) => b.toLowerCase());
        a.optionen.forEach((o, j) => { if (j !== a.richtig) expect(eigene).not.toContain(o.toLowerCase()); });
      }
    }
  });
  it('Bandspiel: richtige Antwort passt zur Frequenz', () => {
    const rng = seeded(9);
    const g = bandSpiel('4');
    for (let i = 0; i < 200; i++) {
      const a = g(rng);
      const f = Number(a.frage.replace(' MHz', '').replace(/\./g, '').replace(',', '.'));
      expect(a.optionen[a.richtig]).toBe(bandFuer(f, BAENDER_KL4)?.name ?? 'nicht erlaubt');
    }
  });
  it('Buchstabieren und Abkürzungen', () => {
    expect(buchstabieren('OE2PDR')).toBe('Oscar Echo Zwo Papa Delta Romeo');
    expect(ABKUERZUNGEN.find((a) => a.kuerzel === 'QSY')?.bedeutung).toMatch(/Frequenz/);
    expect(ABKUERZUNGEN.length).toBeGreaterThan(30);
  });
});
