<script lang="ts">
  import SMeter from './SMeter.svelte';
  import QslKarte from './QslKarte.svelte';
  import { qslStand, rang, serie } from '../spiel';
  import { tag } from '../lernen';
  import { einheitenFuer, katalogMitGegenstand } from '../inhalt';
  import { GEGENSTAENDE, gegenstaendeFuer } from '../katalog';
  import { lernstand, MAX_FACH, sichereFragen } from '../lernen';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  const einheiten = $derived(einheitenFuer(settings.ziel));
  const katalog = $derived(katalogMitGegenstand(settings.ziel));
  const stand = $derived(lernstand(katalog, fortschritt.stand));
  const zahl = $derived(sichereFragen(katalog, fortschritt.stand));
  const reif = $derived(gegenstaendeFuer(settings.ziel).every((g) => stand[g] >= 1));
  const r = $derived(rang(fortschritt.xp, reif, katalog.length, !!fortschritt.bestanden[settings.ziel]));
  const anteil = $derived(r.naechster && Number.isFinite(r.naechster.ab)
    ? (fortschritt.xp - r.rang.ab) / (r.naechster.ab - r.rang.ab) : 1);
  const heute = $derived(tag(new Date()));
  const tage = $derived(serie(fortschritt.verlauf, heute));
  const lerntage = $derived(Object.keys(fortschritt.verlauf).length);
  const qsl = $derived(qslStand(einheiten, fortschritt.stand));
  const erhalten = $derived(qsl.filter((q) => fortschritt.qsl[q.serie.id]));
  const offen = $derived(qsl.filter((q) => !fortschritt.qsl[q.serie.id]));
  const faecher = $derived(
    Array.from({ length: MAX_FACH + 1 }, (_, f) => einheiten.filter((e) => (fortschritt.stand[e.id]?.fach ?? 0) === f).length),
  );
</script>

<div class="stack">
  <section class="card">
    <div class="rang">
      <div>
        <span class="label">Rang</span>
        <h2>{r.rang.titel}</h2>
      </div>
      <strong class="xp">{fortschritt.xp} XP</strong>
    </div>
    <p class="hint">{r.rang.text}</p>
    {#if r.naechster}
      <div class="balken" role="progressbar" aria-label="Fortschritt zum nächsten Rang" aria-valuenow={Math.round(anteil * 100)}><i style:width={`${anteil * 100}%`}></i></div>
      <p class="hint">{#if Number.isFinite(r.naechster.ab)}Noch {r.naechster.ab - fortschritt.xp} XP bis <strong>{r.naechster.titel}</strong>.{:else}
        Nächster Rang: <strong>{r.naechster.titel}</strong> – dafür muss das S-Meter überall S9+ zeigen.{/if}</p>
    {/if}
    <div class="zahlen">
      <div><strong>{tage}</strong><span>{tage === 1 ? 'Tag' : 'Tage'} in Folge</span></div>
      <div><strong>{lerntage}</strong><span>Lerntage</span></div>
      <div><strong>{fortschritt.verlauf[heute] ?? 0}/{settings.tagesziel}</strong><span>heute</span></div>
    </div>
    <p class="hint">XP gibt es für jede eingestufte Frage (+10), jede richtige Antwort im Quiz (+5) und jede
      Prüfungssimulation (+50). Ein einzelner Tag Pause unterbricht die Serie nicht.</p>
  </section>

  <section class="card stack">
    <div>
      <h2>Lernstand</h2>
      <p class="hint">Je Prüfungsgegenstand: wie viel vom gesamten Katalogstoff sicher sitzt. <strong>S9+</strong> heißt prüfungsreif:
        mindestens 95 % der Katalogfragen sitzen sicher, und jede war schon einmal dran.</p>
    </div>
    {#each gegenstaendeFuer(settings.ziel) as g (g)}
      <SMeter titel={GEGENSTAENDE[g]} wert={stand[g]} info={`${zahl[g].sicher} von ${zahl[g].gesamt} Katalogfragen sitzen sicher`} />
    {/each}
  </section>

  <section class="card">
    <h2>Karteikasten</h2>
    <div class="kasten">
      {#each faecher as n, f (f)}
        <div class:leer={!n}>
          <strong>{n}</strong>
          <span>{f === 0 ? 'neu' : `Fach ${f}`}</span>
        </div>
      {/each}
    </div>
    <p class="hint">Jedes „gewusst“ schiebt eine Frage ein Fach weiter; je höher das Fach, desto seltener kommt sie.
      Ab Fach 4 sitzt sie sicher.</p>
  </section>

  <section class="card">
    <h2>QSL-Karten</h2>
    <p class="hint">Für jedes Themengebiet, dessen Fragen alle sicher sitzen (Fach 4 oder höher), bekommst du eine
      QSL-Karte. {erhalten.length} von {qsl.length} gesammelt.</p>
    {#each erhalten as q (q.serie.id)}
      <QslKarte serie={q.serie} datum={fortschritt.qsl[q.serie.id]} />
    {/each}
    <ul class="offen">
      {#each offen as q (q.serie.id)}
        <li>
          <span class="kz">{q.serie.kuerzel}</span>
          <span class="titel">{q.serie.titel}</span>
          <span class="zahl">{q.sicher}/{q.fragen}</span>
          <div class="balken"><i style:width={`${(q.sicher / q.fragen) * 100}%`}></i></div>
        </li>
      {/each}
    </ul>
  </section>
</div>

<style>
  .rang { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
  .rang h2 { margin: 0; }
  .xp { font-size: 1.3rem; color: var(--accent); }
  .balken { height: 8px; background: var(--border); border-radius: 4px; overflow: hidden; }
  .balken i { display: block; height: 100%; background: var(--accent-line); }
  .zahlen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin: 0.8rem 0; text-align: center; }
  .zahlen div { display: grid; background: var(--panel); border-radius: var(--radius); padding: 0.6rem 0.3rem; }
  .zahlen strong { font-size: 1.3rem; line-height: 1.2; }
  .zahlen span { font-size: 0.75rem; color: var(--muted); }
  .offen { list-style: none; margin: 0.6rem 0 0; padding: 0; display: grid; gap: 0.7rem; }
  .offen li { display: grid; grid-template-columns: 3.2rem 1fr auto; gap: 0.25rem 0.6rem; align-items: center; }
  .offen .balken { grid-column: 2 / -1; height: 6px; }
  .kz { grid-row: span 2; font-family: var(--mono); font-weight: 700; color: var(--muted); border: 1px dashed var(--border);
    border-radius: var(--radius); text-align: center; padding: 0.5rem 0; font-size: 0.85rem; }
  .zahl { font-size: 0.85rem; color: var(--muted); }
  .kasten { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.35rem; margin-bottom: 0.8rem; text-align: center; }
  .kasten div { display: grid; padding: 0.5rem 0.1rem; border-radius: var(--radius); background: var(--accent-soft); border: 1px solid var(--note-border); }
  .kasten div.leer { background: var(--panel); border-color: var(--border); }
  .kasten strong { font-size: 1.2rem; }
  .kasten span { font-size: 0.62rem; color: var(--muted); }
</style>
