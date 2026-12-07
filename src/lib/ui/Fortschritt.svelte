<script lang="ts">
  import SMeter from './SMeter.svelte';
  import { katalogMitGegenstand, kartenFuerZiel } from '../inhalt';
  import { GEGENSTAENDE, gegenstaendeFuer } from '../katalog';
  import { lernstand, MAX_FACH, sichereFragen } from '../lernen';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  const karten = $derived(kartenFuerZiel(settings.ziel));
  const katalog = $derived(katalogMitGegenstand(settings.ziel));
  const stand = $derived(lernstand(katalog, karten, fortschritt.stand));
  const zahl = $derived(sichereFragen(katalog, karten, fortschritt.stand));
  const faecher = $derived(
    Array.from({ length: MAX_FACH + 1 }, (_, f) => karten.filter((k) => (fortschritt.stand[k.id]?.fach ?? 0) === f).length),
  );
</script>

<div class="stack">
  <section class="card stack">
    <div>
      <h2>Lernstand</h2>
      <p class="hint">Je Prüfungsgegenstand: wie viel vom gesamten Katalogstoff sicher sitzt. <strong>S9+</strong> heißt prüfungsreif.</p>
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
    <p class="hint">Jedes „gewusst“ schiebt eine Karte ein Fach weiter; je höher das Fach, desto seltener kommt sie.
      Ab Fach 4 sitzt sie sicher.</p>
  </section>

  <p class="hint">Später: QSL-Karten für abgeschlossene Themen, Tagesserie und Erfahrungspunkte (Arbeitsschritt M4).</p>
</div>

<style>
  .kasten { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.35rem; margin-bottom: 0.8rem; text-align: center; }
  .kasten div { display: grid; padding: 0.5rem 0.1rem; border-radius: var(--radius); background: var(--accent-soft); border: 1px solid var(--note-border); }
  .kasten div.leer { background: var(--panel); border-color: var(--border); }
  .kasten strong { font-size: 1.2rem; }
  .kasten span { font-size: 0.62rem; color: var(--muted); }
</style>
