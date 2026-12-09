<script lang="ts">
  // Rückmeldung eines Vortesters zu einer Katalogfrage (nur im Durchsicht-Modus). Wird sofort gespeichert.
  import { kommentiere, markiere, MARKEN, rueckmeldung } from '../rueckmeldung.svelte';

  let { frage, karte }: { frage: string; karte: string } = $props();

  const eintrag = $derived(rueckmeldung.eintraege[frage]);
  let schreiben = $state(false);
  const kommentarOffen = $derived(schreiben || !!eintrag?.kommentar);
</script>

<section class="rm" aria-label="Rückmeldung zu dieser Frage">
  <span class="label">Rückmeldung · {frage}</span>
  <div class="marken">
    {#each MARKEN as m (m.id)}
      <button class="marke {m.id}" aria-pressed={eintrag?.marken.includes(m.id) ?? false} onclick={() => markiere(frage, karte, m.id)}>{m.titel}</button>
    {/each}
    {#if !kommentarOffen}
      <button class="marke" onclick={() => (schreiben = true)}>Kommentar schreiben …</button>
    {/if}
  </div>
  {#if kommentarOffen}
    <label class="kommentar">
      <span class="hint">Kommentar (was fehlt, was ist falsch, Vorschlag)</span>
      <!-- svelte-ignore a11y_autofocus -->
      <textarea rows="3" autofocus={schreiben && !eintrag?.kommentar} value={eintrag?.kommentar ?? ''}
        oninput={(e) => kommentiere(frage, karte, e.currentTarget.value)}></textarea>
    </label>
  {/if}
  <p class="hint stand">{#if eintrag}Gespeichert auf diesem Gerät.{:else}Noch keine Rückmeldung.{/if}
    Senden: Einstellungen → Durchsicht.</p>
</section>

<style>
  .rm { border: 1px dashed var(--accent-line); border-radius: var(--radius); padding: 0.7rem 0.8rem; display: grid; gap: 0.6rem; }
  .rm .label { color: var(--accent); }
  .marken { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .marke { font-size: 0.85rem; padding: 0.3em 0.8em; min-height: 40px; }
  .marke[aria-pressed='true'] { background: var(--accent-soft, var(--panel)); border-color: var(--accent-line); color: var(--accent); font-weight: 600; }
  .marke.passt[aria-pressed='true'] { border-color: var(--ok); color: var(--ok); }
  .kommentar { display: grid; gap: 0.3rem; }
  textarea { font: inherit; font-size: 16px; width: 100%; padding: 0.5em; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg); color: var(--text); resize: vertical; }
  .stand { margin: 0; font-size: 0.78em; }
</style>
