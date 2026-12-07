<script lang="ts">
  // Eine Lernkarte: Frage → (selbst antworten) → Prüfungsantwort aufdecken → Wozu? / Hintergrund / Merkhilfe aufklappen
  import { fragenDerKarte, md } from '../inhalt';
  import { GEGENSTAENDE, KONTAKT } from '../katalog';
  import type { Karte } from '../karten';
  import type { KatalogFrage } from '../fragen';
  import { settings } from '../settings.svelte';

  /** frage: nur diese Katalogfrage zeigen (Prüfungssimulation), ohne „Auch gefragt als“ */
  let { karte, aufgedeckt, frage }: { karte: Karte; aufgedeckt: boolean; frage?: KatalogFrage } = $props();
  // Abbildungen der Prüfungsantwort stehen unter dem orangen Antwortblock (volle Kartenbreite)
  const BILD = /^::bild .*$/gm;
  const antwortText = $derived(karte.antwort.replace(BILD, '').replace(/\n{3,}/g, '\n\n').trim());
  const antwortBilder = $derived((karte.antwort.match(BILD) ?? []).join('\n\n'));
  const fragen = $derived(frage ? [frage] : fragenDerKarte(karte, settings.ziel));
  const meldeLink = $derived(
    `mailto:${KONTAKT}?subject=${encodeURIComponent(`AFU-Trainer: Karte ${karte.id} (${karte.katalog.join(', ')})`)}`
    + `&body=${encodeURIComponent('Was ist falsch oder unklar?\n\n')}`,
  );
</script>

<article class="card karte">
  <div class="kopf label">
    <span>{GEGENSTAENDE[karte.gegenstand]}</span>
    <span>{fragen[0]?.id}{#if karte.status === 'entwurf'} · <span class="entwurf" title="Noch nicht fachlich geprüft">Entwurf</span>{/if}</span>
  </div>
  <h2 class="frage">{fragen[0]?.frage}</h2>
  {#if fragen.length > 1}
    <div class="auch">
      <span class="label">Auch gefragt als</span>
      <ul>{#each fragen.slice(1) as f (f.id)}<li><span class="id">{f.id}</span> {f.frage}</li>{/each}</ul>
    </div>
  {/if}

  {#if !aufgedeckt}
    <p class="tipp">Formuliere deine Antwort – am besten laut, wie in der Prüfung. Dann aufdecken.</p>
  {:else}
    <section class="antwort">
      <span class="label">Prüfungsantwort</span>
      <div class="md">{@html md(antwortText)}</div>
    </section>
    {#if antwortBilder}<div class="md">{@html md(antwortBilder)}</div>{/if}
    <details>
      <summary>Wozu brauche ich das?</summary>
      <div class="md">{@html md(karte.wozu)}</div>
    </details>
    <details>
      <summary>Hintergrund</summary>
      <div class="md">{@html md(karte.hintergrund)}</div>
    </details>
    {#if karte.merkhilfe}
      <p class="note merk"><strong>Merkhilfe:</strong> {@html md(karte.merkhilfe).replace(/^<p>|<\/p>\s*$/g, '')}</p>
    {/if}
    <p class="hint quelle">
      {#if karte.quelle}Quelle: {karte.quelle} · {/if}<a href={meldeLink}>Fehler oder Anmerkung melden</a>
    </p>
  {/if}
</article>

<style>
  .karte { display: grid; gap: 0.9rem; }
  .karte > * { min-width: 0; }
  .kopf { display: flex; justify-content: space-between; gap: 1rem; font-size: 0.68rem; }
  .entwurf { color: var(--accent); }
  .frage { font-size: 1.1rem; margin: 0; }
  .auch ul { list-style: none; margin: 0.3rem 0 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.88em; color: var(--muted); }
  .id { color: var(--accent); font-size: 0.85em; }
  .tipp { color: var(--muted); margin: 0.5rem 0; }
  .antwort { border-left: 3px solid var(--accent-line); padding-left: 0.9rem; }
  .antwort .label { display: block; margin-bottom: 0.3rem; color: var(--accent); }
  details { border-top: 1px solid var(--border); }
  summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 600; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary::before { content: '▸'; color: var(--accent-line); margin-right: 0.5rem; transition: transform 0.15s; }
  details[open] summary::before { transform: rotate(90deg); }
  details .md { padding-bottom: 0.6rem; }
  .md :global(p) { margin: 0 0 0.7em; }
  .md :global(p:last-child) { margin-bottom: 0; }
  .md :global(ul) { margin: 0.3em 0 0.7em; padding-left: 1.2rem; }
  .md :global(li) { margin-bottom: 0.25em; }
  .md :global(strong) { color: var(--accent); }
  .merk { margin: 0; }
  .merk :global(strong) { color: inherit; }
  .quelle { font-size: 0.8em; margin: 0; }
</style>
