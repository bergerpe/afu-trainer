import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import fotos from '../../inhalte/fotos/fotos.json';

const info = fotos as Record<string, { urheber: string; lizenz: string; lizenzUrl: string; quelle: string }>;
const karten = ['recht', 'betrieb', 'technik'].flatMap((t) =>
  readdirSync(`inhalte/${t}`).filter((f) => f.endsWith('.md')).map((f) => readFileSync(`inhalte/${t}/${f}`, 'utf8')),
);
const verwendet = karten.flatMap((k) => [...k.matchAll(/^::foto\s+([\w-]+)/gm)].map((m) => m[1]));

describe('Fotos', () => {
  it('jedes verwendete Foto hat Datei und Lizenzangabe', () => {
    for (const name of verwendet) {
      expect(existsSync(`inhalte/fotos/${name}.webp`), name).toBe(true);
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
    for (const f of readdirSync('inhalte/fotos').filter((f) => f.endsWith('.webp'))) {
      expect(verwendet, f).toContain(f.replace('.webp', ''));
      expect(readFileSync(`inhalte/fotos/${f}`).length, f).toBeLessThan(120_000);
    }
  });
});
