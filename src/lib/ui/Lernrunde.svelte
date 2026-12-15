<script lang="ts">
  // Eine Lernrunde: Katalogfragen der Reihe nach, Selbsteinstufung, „nicht gewusst“ kommt am Ende der Runde noch einmal.
  import Lernkarte from './Lernkarte.svelte';
  import { bewerte, tag, type Bewertung } from '../lernen';
  import type { Lerneinheit } from '../inhalt';
  import { fortschritt, gibXp, zaehleHeute } from '../fortschritt.svelte';
  import { XP } from '../spiel';

  let { einheiten, fertig }: { einheiten: Lerneinheit[]; fertig: (e: Record<Bewertung, number>) => void } = $props();

  // svelte-ignore state_referenced_locally
  let warteschlange = $state<Lerneinheit[]>([...einheiten]);
  let i = $state(0);
  let aufgedeckt = $state(false);
  const ergebnis: Record<Bewertung, number> = { gewusst: 0, teilweise: 0, nicht: 0 };
  const wiederholt = new Map<string, number>();

  const einheit = $derived(warteschlange[i]);

  function einstufen(b: Bewertung) {
    const heute = tag(new Date());
    fortschritt.stand[einheit.id] = bewerte(fortschritt.stand[einheit.id], b, heute);
    zaehleHeute();
    gibXp(XP.einstufung);
    ergebnis[b]++;
    // Nicht gewusst: noch einmal am Ende dieser Runde (höchstens zweimal je Frage)
    if (b === 'nicht' && (wiederholt.get(einheit.id) ?? 0) < 2) {
      wiederholt.set(einheit.id, (wiederholt.get(einheit.id) ?? 0) + 1);
      warteschlange.push(einheit);
    }
    aufgedeckt = false;
    window.scrollTo({ top: 0 });
    if (i + 1 >= warteschlange.length) fertig({ ...ergebnis });
    else i++;
  }
</script>

<div class="runde">
  <div class="fortschritt" aria-label="Fortschritt der Runde">
    <span class="label">Frage {i + 1} von {warteschlange.length}</span>
    <div class="balken"><i style:width={`${(i / warteschlange.length) * 100}%`}></i></div>
  </div>

  {#key einheit.id + i}
    <Lernkarte {einheit} {aufgedeckt} />
  {/key}

  <div class="aktionen">
    {#if !aufgedeckt}
      <button class="primary breit" onclick={() => (aufgedeckt = true)}>Antwort aufdecken</button>
    {:else}
      <span class="label frage">Wie gut wusstest du es?</span>
      <span class="ehrlich">Gewusst heißt: hätte ich so in der Prüfung gesagt.</span>
      <div class="drei">
        <button class="nicht" onclick={() => einstufen('nicht')}>Nicht<br />gewusst</button>
        <button class="teil" onclick={() => einstufen('teilweise')}>Teil&shy;weise</button>
        <button class="gewusst" onclick={() => einstufen('gewusst')}>Gewusst</button>
      </div>
    {/if}
  </div>
</div>

<style>
  .runde { display: grid; gap: 0.8rem; }
  .fortschritt { display: grid; gap: 0.3rem; }
  .balken { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; }
  .balken i { display: block; height: 100%; background: var(--accent-line); transition: width 0.2s; }
  /* Aktionen im Daumenbereich: über der Navigation festgeheftet */
  .aktionen {
    position: sticky;
    bottom: calc(var(--nav-h) + env(safe-area-inset-bottom));
    background: var(--bg);
    padding: 0.7rem 0 0.4rem;
    border-top: 1px solid var(--border);
    display: grid;
    gap: 0.4rem;
  }
  .breit { width: 100%; min-height: 52px; font-size: 1rem; }
  .frage { text-align: center; }
  .ehrlich { text-align: center; font-size: 0.78rem; color: var(--muted); margin-top: -0.3rem; }
  .drei { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .drei button { min-height: 56px; line-height: 1.2; font-weight: 600; }
  .nicht { border-color: color-mix(in srgb, var(--bad) 50%, var(--border)); }
  .teil { border-color: var(--accent-line); }
  .gewusst { border-color: color-mix(in srgb, var(--ok) 60%, var(--border)); color: var(--ok); }
  @media (min-width: 900px) { .aktionen { bottom: 0; } }
</style>
