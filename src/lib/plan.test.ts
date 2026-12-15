import { describe, expect, it } from 'vitest';
import { empfohleneWochen, lernplan, passendesTagesziel, tageBis } from './plan';
import { fragenAnzahl } from './katalog';
import { TAGESZIELE } from './settings.svelte';

const ids = (n: number) => Array.from({ length: n }, (_, i) => `T34-${String(i + 1).padStart(2, '0')}`);

describe('Lernplan bis zur Prüfung', () => {
  it('empfohlene Vorbereitung: Klasse 4 sieben, Klasse 3 sechs, Aufstockung fünf Wochen', () => {
    expect(fragenAnzahl('4')).toBe(191);
    expect(empfohleneWochen(fragenAnzahl('4'))).toBe(7);
    expect(empfohleneWochen(fragenAnzahl('3'))).toBe(6);
    expect(empfohleneWochen(fragenAnzahl('3to4'))).toBe(5);
  });

  it('zählt Tage über Monats- und Jahresgrenzen', () => {
    expect(tageBis('2026-12-09', '2027-01-20')).toBe(42);
    expect(tageBis('2027-03-30', '2027-03-28')).toBe(-2);
  });

  it('genug Zeit: neue Fragen vor der Schlussphase, höchstens eine Runde am Tag', () => {
    const p = lernplan(ids(56), {}, '2026-12-09', '2027-01-20'); // 42 Tage, 24 davon für Neues
    expect(p).toMatchObject({ status: 'gut', tage: 42, neu: 56, offen: 0, neuProTag: 3 });
    expect(p.neueBis).toBe('2026-12-27');
  });

  it('wenig Zeit: mehr Fragen je Tag, Status knapp oder eng', () => {
    // 30 Tage: 12 Tage für Neues → 16 je Tag, also zwei Runden täglich
    expect(lernplan(ids(191), {}, '2026-12-09', '2027-01-08')).toMatchObject({ status: 'knapp', tage: 30, neuProTag: 16 });
    const kurz = lernplan(ids(191), {}, '2026-12-09', '2026-12-16'); // 7 Tage
    expect(kurz.status).toBe('eng');
    expect(kurz.neuProTag).toBe(39);
  });

  it('berücksichtigt Gelerntes; Sonderfälle vorbei, heute, fertig', () => {
    const stand = { 'T34-01': { fach: 4, faellig: '2027-01-01', anzahl: 4 }, 'T34-02': { fach: 2, faellig: '2026-12-10', anzahl: 2 } };
    expect(lernplan(ids(2), stand, '2026-12-09', '2027-01-20')).toMatchObject({ status: 'fertig', neu: 0, offen: 1 });
    expect(lernplan(ids(3), stand, '2026-12-09', '2026-12-09').status).toBe('heute');
    expect(lernplan(ids(3), stand, '2026-12-09', '2026-12-01').status).toBe('vorbei');
  });

  it('Tagesziel: Neues plus Wiederholung, auf wählbare Stufen gerundet', () => {
    expect(passendesTagesziel(3, TAGESZIELE)).toBe(10);
    expect(passendesTagesziel(8, TAGESZIELE)).toBe(20);
    expect(passendesTagesziel(40, TAGESZIELE)).toBe(30);
  });
});
