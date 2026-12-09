// Abdeckungsbericht: Welche Katalogfragen sind schon durch Lernkarten (inhalte/**/*.md) beantwortet?
// Prüft außerdem die Kopfdaten jeder Karte. Ohne Abhängigkeiten, läuft mit `npm run abdeckung`.
// Exit-Code 1 bei Formatfehlern (nicht bei fehlender Abdeckung – die wächst schrittweise).
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const { fragen } = JSON.parse(readFileSync(join(root, 'katalog/fragen.json'), 'utf8'));
const ids = new Set(fragen.map((f) => f.id));

const PFLICHT = ['id', 'katalog', 'gegenstand', 'thema', 'status'];
const ABSCHNITTE = ['Prüfungsantwort', 'Wozu?', 'Hintergrund'];
// Abschnitte, die jede Katalogfrage einer Karte mit mehreren Fragen einzeln braucht („## Wozu? B14-10“)
const JE_FRAGE = ['Prüfungsantwort', 'Wozu?', 'Hintergrund'];
// Text je Frage für Wozu und Hintergrund, um Doppelungen zu finden: Text → [Frage-IDs]
const texteJe = { 'Wozu?': new Map(), Hintergrund: new Map() };
const abschnitt = (text, kopf) => text.split(new RegExp(`^## ${kopf.replace('?', '\\?')}\\s*$`, 'm'))[1]?.split(/^## /m)[0].trim();

function dateien(dir) {
  let out = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out = out.concat(dateien(p));
    else if (n.endsWith('.md') && n !== 'README.md') out.push(p);
  }
  return out;
}

/** Einfache Kopfdaten: `schluessel: wert` und `schluessel: [a, b]` */
export function kopfdaten(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const d = {};
  for (const z of m[1].split('\n')) {
    const k = z.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
    if (!k) continue;
    const v = k[2];
    // Liste: Komma + Leerzeichen trennt, „7,6 MHz“ bleibt ganz (gleiche Regel wie src/lib/karten.ts)
    d[k[1]] = v.startsWith('[') ? v.slice(1, -1).split(/,\s+/).map((s) => s.trim()).filter(Boolean) : v;
  }
  return d;
}

const fehler = [];
const pruefpunkte = []; // [Datei, Karte, Katalog, Punkte]
const abgedeckt = new Map(); // Katalog-ID -> [Karten]
const karten = dateien(join(root, 'inhalte'));
const status = { entwurf: 0, geprueft: 0 };
const kartenIds = new Set();
const quizFragen = new Map();

for (const datei of karten) {
  const name = relative(root, datei);
  const text = readFileSync(datei, 'utf8');
  const d = kopfdaten(text);
  if (!d) { fehler.push(`${name}: keine Kopfdaten (--- … ---)`); continue; }
  for (const p of PFLICHT) if (!d[p] || (Array.isArray(d[p]) && !d[p].length)) fehler.push(`${name}: Pflichtfeld „${p}“ fehlt`);
  if (kartenIds.has(d.id)) fehler.push(`${name}: id „${d.id}“ doppelt`);
  kartenIds.add(d.id);
  if (d.status && !(d.status in status)) fehler.push(`${name}: status muss „entwurf“ oder „geprueft“ sein`);
  else if (d.status) status[d.status]++;
  const zp = text.split(/^## Zu prüfen\s*$/m)[1];
  if (zp) pruefpunkte.push([name, d.id, d.katalog ?? [], zp.split(/^## /m)[0].trim()]);
  const fids = d.katalog ?? [];
  if (fids.length > 1) {
    // Mehrere Katalogfragen: jede braucht eigene Antwort, eigenes Wozu und eigenen Hintergrund („## Wozu? B14-10“)
    for (const k of fids) for (const a of JE_FRAGE) if (!text.includes(`## ${a} ${k}\n`)) fehler.push(`${name}: „## ${a} ${k}“ fehlt`);
    for (const a of ['Wozu?', 'Hintergrund']) if (abschnitt(text, a) !== undefined) fehler.push(`${name}: gemeinsamer Abschnitt „## ${a}“ – bitte je Frage („## ${a} ${fids[0]}“ …)`);
  } else {
    for (const a of ABSCHNITTE) if (!text.includes(`## ${a}`)) fehler.push(`${name}: Abschnitt „## ${a}“ fehlt`);
  }
  for (const a of ['Wozu?', 'Hintergrund']) {
    for (const k of fids) {
      const t = (fids.length > 1 ? abschnitt(text, `${a} ${k}`) : abschnitt(text, a)) ?? '';
      if (!t) continue;
      const m = texteJe[a];
      m.set(t, [...(m.get(t) ?? []), k]);
    }
  }
  // Quiz: mindestens zwei Fragen, je genau eine richtige und mindestens zwei falsche Antworten
  const quiz = text.split(/^## Quiz\s*$/m)[1]?.split(/^## /m)[0] ?? '';
  const qs = quiz.split(/^- /m).slice(1);
  if (qs.length < 2) fehler.push(`${name}: „## Quiz“ mit mindestens zwei Fragen fehlt`);
  for (const q of qs) {
    const frage = q.split('\n')[0].trim();
    const r = (q.match(/^\s+- \[x\] /gm) ?? []).length, f = (q.match(/^\s+- \[ \] /gm) ?? []).length;
    if (r !== 1 || f < 2) fehler.push(`${name}: Quizfrage „${frage}“ braucht genau eine richtige und mindestens zwei falsche Antworten`);
    if (quizFragen.has(frage)) fehler.push(`${name}: Quizfrage „${frage}“ gibt es schon in ${quizFragen.get(frage)}`);
    quizFragen.set(frage, name);
  }
  const zeilen = text.split('\n');
  zeilen.forEach((z, i) => {
    const n = zeilen[i + 1];
    if (z.startsWith('|') && n && n.trim() && !n.startsWith('|')) fehler.push(`${name}: nach der Tabelle (Zeile ${i + 1}) fehlt eine Leerzeile`);
  });
  for (const k of d.katalog ?? []) {
    if (!ids.has(k)) fehler.push(`${name}: unbekannte Katalogfrage „${k}“`);
    else abgedeckt.set(k, [...(abgedeckt.get(k) ?? []), d.id]);
  }
}

const TEILE = { R: 'Recht', B14: 'Betrieb Kl. 1/4', B3: 'Betrieb Kl. 3', T34: 'Technik Kl. 3/4' };
console.log(`Lernkarten: ${karten.length} (geprüft ${status.geprueft}, Entwurf ${status.entwurf})\n`);
console.log('Teil              abgedeckt');
let summe = 0;
for (const [t, titel] of Object.entries(TEILE)) {
  const alle = fragen.filter((f) => f.teil === t);
  const n = alle.filter((f) => abgedeckt.has(f.id)).length;
  summe += n;
  const balken = '█'.repeat(Math.round((n / alle.length) * 20)).padEnd(20, '·');
  console.log(`${titel.padEnd(17)} ${balken} ${String(n).padStart(3)}/${alle.length}`);
}
console.log(`${'Gesamt'.padEnd(17)} ${' '.repeat(20)} ${String(summe).padStart(3)}/${fragen.length}`);

if (process.argv.includes('--offen')) {
  console.log('\nNoch ohne Lernkarte:');
  for (const f of fragen) if (!abgedeckt.has(f.id)) console.log(`  ${f.id.padEnd(7)} ${f.frage}`);
}
if (process.argv.includes('--pruefliste')) {
  // Prüfliste für erfahrene Funkamateure und Prüfer: alle offenen Punkte aus den Karten
  const zeilen = [
    '# Prüfliste: offene fachliche Fragen zu den Lernkarten',
    '',
    'Automatisch erzeugt mit `npm run pruefliste` aus den Abschnitten „Zu prüfen“ der Lernkarten.',
    'Allgemeine Fragen, die keine einzelne Karte betreffen: `docs/offene-fragen.md`.',
    '',
  ];
  for (const [datei, id, kat, punkte] of pruefpunkte) zeilen.push(`## ${id} (${kat.join(', ')})`, '', `Datei: \`${datei}\``, '', punkte, '');
  writeFileSync(join(root, 'docs/pruefliste.md'), zeilen.join('\n'));
  console.log(`\ndocs/pruefliste.md: ${pruefpunkte.length} Karten mit offenen Punkten`);
}
// Gleicher Wozu-/Hintergrund-Text bei zwei Fragen, die ein Lernender beide sieht (B3 und B14 sieht nie dieselbe Person)
const teil = (id) => id.split('-')[0];
const zusammen = (a, b) => !((teil(a) === 'B3' && teil(b) === 'B14') || (teil(a) === 'B14' && teil(b) === 'B3'));
for (const [a, m] of Object.entries(texteJe)) {
  for (const ids of m.values()) {
    const paar = ids.flatMap((x, i) => ids.slice(i + 1).filter((y) => zusammen(x, y)).map((y) => `${x}/${y}`));
    if (paar.length) fehler.push(`„${a}“: gleicher Text bei ${paar.join(', ')} – jede Frage braucht ihren eigenen`);
  }
}

if (fehler.length) {
  console.error(`\n${fehler.length} Fehler:\n  ` + fehler.join('\n  '));
  process.exit(1);
}
