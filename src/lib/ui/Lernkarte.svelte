<script lang="ts">
  // Eine Katalogfrage: Frage → (selbst antworten) → Prüfungsantwort aufdecken → Wozu? / Hintergrund / Merkhilfe aufklappen
  import { md, type Lerneinheit } from '../inhalt';
  import { katalogNr } from '../fragen';
  import { GEGENSTAENDE } from '../katalog';
  import { rueckmeldung } from '../rueckmeldung.svelte';
  import Rueckmeldung from './Rueckmeldung.svelte';

  let { einheit, aufgedeckt }: { einheit: Lerneinheit; aufgedeckt: boolean } = $props();
  const karte = $derived(einheit.karte);
  // Abbildungen der Prüfungsantwort stehen unter dem orangen Antwortblock (volle Kartenbreite)
  const BILD = /^::bild .*$/gm;
  const antwortText = $derived(einheit.antwort.replace(BILD, '').replace(/\n{3,}/g, '\n\n').trim());
  const antwortBilder = $derived((einheit.antwort.match(BILD) ?? []).join('\n\n'));
</script>

<article class="card karte">
  <div class="kopf label">
    <span>{GEGENSTAENDE[einheit.gegenstand]}</span>
    <span>Katalog {katalogNr(einheit.id)}{#if karte.status === 'entwurf'} · <span class="entwurf" title="Noch nicht fachlich geprüft">Entwurf</span>{/if}</span>
  </div>
  <h2 class="frage">{einheit.frage.frage}</h2>
  {#if einheit.frage.liste}
    <ul class="liste">{#each einheit.frage.liste as l (l.kuerzel)}<li>{l.kuerzel}</li>{/each}</ul>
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
      <div class="md">{@html md(einheit.wozu)}</div>
    </details>
    <details>
      <summary>Hintergrund</summary>
      <div class="md">{@html md(einheit.hintergrund)}</div>
    </details>
    {#if karte.merkhilfe}
      <p class="note merk"><strong>Merkhilfe:</strong> {@html md(karte.merkhilfe).replace(/^<p>|<\/p>\s*$/g, '')}</p>
    {/if}
    {#if karte.quelle}<p class="hint quelle">Quelle: {karte.quelle}</p>{/if}
    {#if rueckmeldung.aktiv}
      {#key einheit.id}<Rueckmeldung frage={einheit.id} karte={karte.id} />{/key}
    {/if}
  {/if}
</article>

<style>
  .karte { display: grid; gap: 0.9rem; }
  .karte > * { min-width: 0; }
  .kopf { display: flex; justify-content: space-between; gap: 1rem; font-size: 0.68rem; }
  .entwurf { color: var(--accent); }
  .frage { font-size: 1.1rem; margin: 0; }
  .liste { list-style: none; margin: -0.3rem 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.35rem; }
  .liste li { font-family: var(--mono); font-size: 0.85em; padding: 0.1em 0.5em; border: 1px solid var(--border); border-radius: var(--radius); }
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
