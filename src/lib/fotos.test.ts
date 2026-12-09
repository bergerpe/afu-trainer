import { describe, expect, it } from 'vitest';
import fotos from '../../inhalte/fotos/fotos.json';

const info = fotos as Record<string, { urheber: string; lizenz: string; lizenzUrl: string; quelle: string }>;
const karten = Object.values(import.meta.glob('/inhalte/{recht,betrieb,technik}/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>);
// Fotodateien als Daten-URL: Name → Größe in Bytes (Base64 ≈ 4/3 der Dateigröße)
const dateien = Object.fromEntries(
  Object.entries(import.meta.glob('/inhalte/fotos/*.webp', { query: '?inline', import: 'default', eager: true }) as Record<string, string>)
    .map(([pfad, url]) => [pfad.split('/').pop()!.replace(/\.webp$/, ''), Math.round((url.length - url.indexOf(',') - 1) * 0.75)]),
);
const verwendet = karten.flatMap((k) => [...k.matchAll(/^::foto\s+([\w-]+)/gm)].map((m) => m[1]));

describe('Fotos', () => {
  it('jedes verwendete Foto hat Datei und Lizenzangabe', () => {
    expect(verwendet.length).toBeGreaterThan(0);
    for (const name of verwendet) {
      expect(dateien[name], name).toBeDefined();
      expect(info[name], name).toBeDefined();
    }
  });
  it('jede Lizenzangabe ist vollständig und frei', () => {
    for (const [name, i] of Object.entries(info)) {
      expect(i.urheber && i.quelle.startsWith('https://commons.wikimedia.org/'), name).toBeTruthy();
      expect(['gemeinfrei', 'CC0', 'CC BY 2.0', 'CC BY 4.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0']).toContain(i.lizenz);
      if (i.lizenz.startsWith('CC BY')) expect(i.lizenzUrl, name).toMatch(/^https:\/\/creativecommons\.org\//);
    }
  });
  it('jede Datei ist verwendet und klein genug', () => {
    for (const [name, groesse] of Object.entries(dateien)) {
      expect(verwendet, name).toContain(name);
      expect(groesse, name).toBeLessThan(120_000);
    }
  });
});
