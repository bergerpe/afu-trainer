import { describe, expect, it } from 'vitest';
import { ABKUERZUNGEN, abkuerzungsSpiel, bandFuer, BAENDER_KL4, bandSpiel, buchstabieren, buchstabierSpiel, zufallsLocator, dezibelSpiel, kartenQuiz, landeskennerSpiel, type Generator } from './quiz';
import { einheitenFuer } from './inhalt';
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
    
    pruefeGenerator(buchstabierSpiel);
    pruefeGenerator(abkuerzungsSpiel);
    pruefeGenerator(landeskennerSpiel);
    pruefeGenerator(bandSpiel('3'));
    pruefeGenerator(bandSpiel('4'));
    pruefeGenerator(dezibelSpiel);
  });
  it('Schnellquiz: jede Quizfrage hat eine richtige und mindestens zwei falsche Antworten, keine doppelt', () => {
    const einheiten = einheitenFuer('4');
    const fragen = [...new Set(einheiten.map((e) => e.karte))].flatMap((k) => k.quiz.map((q) => ({ k: k.id, q })));
    for (const { k, q } of fragen) {
      expect(q.richtig, `${k}: ${q.frage}`).toBeTruthy();
      expect(q.falsch.length, `${k}: ${q.frage}`).toBeGreaterThanOrEqual(2);
      expect(new Set([q.richtig, ...q.falsch]).size, `${k}: ${q.frage}`).toBe(q.falsch.length + 1);
    }
  });
  it('Schnellquiz: keine Frage doppelt, bevor alle dran waren; nur aus dem gewählten Gebiet', () => {
    const technik = einheitenFuer('4', 'technik');
    const n = [...new Set(technik.map((e) => e.karte))].reduce((s, k) => s + k.quiz.length, 0);
    if (!n) return;
    const g = kartenQuiz(technik);
    const rng = seeded(5);
    const gesehen = Array.from({ length: n }, () => g(rng));
    expect(new Set(gesehen.map((a) => a.frage)).size).toBe(n);
    expect(gesehen.every((a) => a.art === 'Technik')).toBe(true);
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
    expect(buchstabieren('JN67mt')).toBe('Juliett November Sechs Sieben Mike Tango');
    expect(buchstabieren('Mödling')).toBe('Mike Oscar Echo Delta Lima India November Golf');
    for (let i = 0; i < 200; i++) expect(zufallsLocator(Math.random)).toMatch(/^(JN|JO|IN|KN)\d\d[A-X]{2}$/);
    expect(buchstabieren('Gmünd')).toBe('Golf Mike Uniform Echo November Delta');
    expect(ABKUERZUNGEN.find((a) => a.kuerzel === 'QSY')?.bedeutung).toMatch(/Frequenz/);
    expect(ABKUERZUNGEN.length).toBeGreaterThan(30);
  });
});
