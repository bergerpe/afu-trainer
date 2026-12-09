#!/usr/bin/env node
// Führt Rückmeldungs-Dateien der Vortester zusammen (Export aus Einstellungen → Durchsicht) und gibt einen
// Bericht je Katalogfrage als Markdown aus.
//
//   node tools/rueckmeldungen.mjs datei1.json [datei2.json …] > bericht.md
//
// Schickt derselbe Tester mehrere Dateien, gilt je Frage seine jüngste Rückmeldung.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

// Katalognummer wie im Fragenkatalog (Abschnitt / Nummer) zur internen Kennung
const ABSCHNITT = { R: '1', B14: '2.1', B3: '2.2', T34: '3.2' };
const katalogNr = (id) => { const m = /^(R|B14|B3|T34)-(\d+)$/.exec(id); return m ? `${ABSCHNITT[m[1]]} / ${m[2]}` : id; };

const TITEL = {
  passt: 'passt so', 'zu-detailliert': 'zu detailliert', 'zu-einfach': 'zu einfach', fehler: 'fachlich falsch', unklar: 'unklar',
};
const dateien = process.argv.slice(2);
if (!dateien.length) {
  console.error('Aufruf: node tools/rueckmeldungen.mjs datei1.json [datei2.json …]');
  process.exit(1);
}

// frage → tester → Eintrag (jüngster gewinnt)
const je = new Map();
const texte = new Map();
const tester = new Set();
for (const d of dateien) {
  let j;
  try { j = JSON.parse(readFileSync(d, 'utf8')); } catch (e) { console.error(`${d}: kein gültiges JSON (${e.message})`); process.exitCode = 1; continue; }
  if (j.app !== 'AFU-Trainer' || !Array.isArray(j.rueckmeldungen)) { console.error(`${d}: keine Rückmeldungs-Datei des AFU-Trainers`); process.exitCode = 1; continue; }
  const wer = (j.tester || basename(d, '.json')).trim();
  tester.add(wer);
  for (const r of j.rueckmeldungen) {
    if (!r || typeof r.frage !== 'string') continue;
    texte.set(r.frage, r.frageText || texte.get(r.frage) || '');
    const m = je.get(r.frage) ?? new Map();
    const alt = m.get(wer);
    if (!alt || (r.geaendert || '') >= (alt.geaendert || '')) m.set(wer, { ...r, version: j.version });
    je.set(r.frage, m);
  }
}

// Katalogreihenfolge: R, B14, B3, T34, dann Nummer
const TEIL = { R: 0, B14: 1, B3: 2, T34: 3 };
const rang = (id) => { const [t, n] = id.split('-'); return (TEIL[t] ?? 9) * 1000 + Number(n); };
const ids = [...je.keys()].sort((a, b) => rang(a) - rang(b));

const zaehl = {};
let kritik = 0;
for (const id of ids) {
  let k = false;
  for (const e of je.get(id).values()) for (const m of e.marken) { zaehl[m] = (zaehl[m] ?? 0) + 1; if (m !== 'passt') k = true; }
  if (k || [...je.get(id).values()].some((e) => e.kommentar?.trim())) kritik++;
}

const out = [];
out.push(`# Rückmeldungen AFU-Trainer`, '');
out.push(`${dateien.length} Datei(en), Tester: ${[...tester].join(', ') || '–'}. ${ids.length} Fragen mit Rückmeldung, davon ${kritik} mit Kritik oder Kommentar.`);
out.push('', Object.entries(TITEL).map(([m, t]) => `${t}: ${zaehl[m] ?? 0}`).join(' · '), '');
for (const id of ids) {
  const eintraege = [...je.get(id).entries()];
  const nurPasst = eintraege.every(([, e]) => e.marken.length === 1 && e.marken[0] === 'passt' && !e.kommentar?.trim());
  out.push(`## ${katalogNr(id)} (${id})${nurPasst ? ' ✓' : ''} – ${texte.get(id)}`, '');
  for (const [wer, e] of eintraege) {
    const marken = e.marken.map((m) => TITEL[m] ?? m).join(', ') || '–';
    out.push(`- **${wer}** (Karte \`${e.karte}\`): ${marken}`);
    if (e.kommentar?.trim()) out.push(...e.kommentar.trim().split('\n').map((z) => `  > ${z}`));
  }
  out.push('');
}
console.log(out.join('\n'));
