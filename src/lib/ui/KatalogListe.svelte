<script lang="ts">
  // Alle Katalogfragen des gewählten Ziels, je Katalogteil aufklappbar
  import { fragenFuer, QUELLE } from '../fragen';
  import { TEILE, teileFuer } from '../katalog';
  import { settings } from '../settings.svelte';

  const fragen = $derived(fragenFuer(settings.ziel));
</script>

<section class="card">
  <h2>Fragenkatalog</h2>
  <p class="hint">Wortlaut aus dem <a href={QUELLE.url} rel="noopener">{QUELLE.titel}</a> des Fernmeldebüros.
    Die Prüfer formulieren frei, orientieren sich aber daran.</p>
  {#each teileFuer(settings.ziel) as t (t)}
    <details>
      <summary><span>{TEILE[t].titel}</span><span class="n">{TEILE[t].fragen}</span></summary>
      <ol>
        {#each fragen.filter((f) => f.teil === t) as f (f.id)}
          <li>
            <span class="id">{f.id}</span>
            <span>{f.frage}
              {#if f.liste}
                <span class="liste">{f.liste.map((l) => l.kuerzel).join(' · ')}</span>
              {/if}
            </span>
          </li>
        {/each}
      </ol>
    </details>
  {/each}
</section>

<style>
  details { border-top: 1px solid var(--border); }
  details:last-child { border-bottom: 1px solid var(--border); }
  summary {
    display: flex; justify-content: space-between; gap: 0.4rem; align-items: center;
    min-height: 48px; cursor: pointer; font-weight: 600; list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary::before { content: "▸"; color: var(--accent-line); transition: transform 0.15s; }
  details[open] summary::before { transform: rotate(90deg); }
  summary > span:first-child { flex: 1; }
  .n { color: var(--muted); font-weight: 400; font-size: 0.85em; }
  ol { list-style: none; margin: 0 0 1rem; padding: 0; display: grid; gap: 0.6rem; }
  li { display: grid; grid-template-columns: 4.2em 1fr; gap: 0.5rem; font-size: 0.92em; }
  .id { color: var(--accent); font-size: 0.85em; padding-top: 0.1em; }
  .liste { display: block; color: var(--muted); font-size: 0.9em; margin-top: 0.2rem; }
</style>
