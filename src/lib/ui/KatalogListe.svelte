<script lang="ts">
  // Alle Katalogfragen des gewählten Ziels, je Katalogteil aufklappbar. Eine Frage antippen öffnet ihre Lernkarte.
  import { fragenFuer, QUELLE } from '../fragen';
  import { einheit } from '../inhalt';
  import { TEILE, teileFuer, type Teil } from '../katalog';
  import { settings } from '../settings.svelte';

  /** offen: aufgeklappte Katalogteile (bleiben beim Zurückkommen von einer Lernkarte offen) */
  let { oeffne, offen = $bindable([]) }: { oeffne: (id: string) => void; offen?: Teil[] } = $props();

  const fragen = $derived(fragenFuer(settings.ziel));

  function umschalten(t: Teil, e: Event) {
    const auf = (e.currentTarget as HTMLDetailsElement).open;
    offen = auf ? [...new Set([...offen, t])] : offen.filter((x) => x !== t);
  }
</script>

<section class="card">
  <h2>Fragenkatalog</h2>
  <p class="hint">Wortlaut aus dem <a href={QUELLE.url} rel="noopener">{QUELLE.titel}</a> des Fernmeldebüros.
    Die Prüfer formulieren frei, orientieren sich aber daran. Tippe eine Frage an, um ihre Lernkarte zu öffnen.</p>
  {#each teileFuer(settings.ziel) as t (t)}
    <details open={offen.includes(t)} ontoggle={(e) => umschalten(t, e)}>
      <summary><span>{TEILE[t].abschnitt} {TEILE[t].titel}</span><span class="n">{TEILE[t].fragen}</span></summary>
      <ol>
        {#each fragen.filter((f) => f.teil === t) as f (f.id)}
          <li>
            {#if einheit(f.id)}
              <button class="frage" id={`katalog-${f.id}`} onclick={() => oeffne(f.id)}>
                <span class="id">{String(f.nr).padStart(2, '0')}</span>
                <span>{f.frage}
                  {#if f.liste}<span class="liste">{f.liste.map((l) => l.kuerzel).join(' · ')}</span>{/if}
                </span>
              </button>
            {:else}
              <div class="frage">
                <span class="id">{String(f.nr).padStart(2, '0')}</span>
                <span>{f.frage} <span class="liste">Noch keine Lernkarte.</span></span>
              </div>
            {/if}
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
  ol { list-style: none; margin: 0 0 1rem; padding: 0; display: grid; gap: 0.15rem; }
  .frage {
    display: grid; grid-template-columns: 4.2em 1fr; gap: 0.5rem; width: 100%; font-size: 0.92em; line-height: 1.45;
    text-align: left; padding: 0.45rem 0.4rem; border: 0; border-radius: var(--radius); background: none; color: var(--text); font-weight: 400;
  }
  button.frage { cursor: pointer; min-height: 44px; }
  button.frage:hover { background: var(--panel); }
  button.frage:focus-visible { outline: 2px solid var(--accent-line); outline-offset: -2px; }
  .id { color: var(--accent); font-size: 0.85em; padding-top: 0.1em; }
  .liste { display: block; color: var(--muted); font-size: 0.9em; margin-top: 0.2rem; }
</style>
