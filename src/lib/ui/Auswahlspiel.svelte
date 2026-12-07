<script lang="ts">
  // Ein Durchgang mit Auswahlaufgaben (Schnellquiz oder Minispiel): antippen, sofort Rückmeldung, am Ende Punkte.
  import type { Generator } from '../quiz';
  import { fortschritt, gibXp } from '../fortschritt.svelte';
  import { XP } from '../spiel';

  let { titel, generator, spielId, anzahl = 10, ende }: {
    titel: string; generator: Generator; spielId: string; anzahl?: number; ende: () => void;
  } = $props();

  // svelte-ignore state_referenced_locally
  let aufgabe = $state(generator(Math.random));
  let nr = $state(1);
  let gewaehlt = $state<number | null>(null);
  let richtig = $state(0);
  let fertig = $state(false);
  // svelte-ignore state_referenced_locally
  const bisher = fortschritt.spiele[spielId] ?? 0;

  function waehle(i: number) {
    if (gewaehlt !== null) return;
    gewaehlt = i;
    if (i === aufgabe.richtig) { richtig++; gibXp(XP.richtig); }
  }

  function weiter() {
    if (nr >= anzahl) {
      fertig = true;
      if (richtig > bisher) fortschritt.spiele[spielId] = richtig;
      return;
    }
    // keine Aufgabe zweimal hintereinander
    let neu = generator(Math.random);
    for (let v = 0; v < 5 && neu.frage === aufgabe.frage; v++) neu = generator(Math.random);
    aufgabe = neu;
    gewaehlt = null;
    nr++;
  }
</script>

<div class="stack spiel">
  <div class="kopf">
    <span class="label">{titel}</span>
    <button class="zurueck" onclick={ende}>Beenden</button>
  </div>

  {#if !fertig}
    <div class="balken" role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={anzahl} aria-valuenow={nr - 1} aria-valuetext={`Aufgabe ${nr} von ${anzahl}`}><i style:width={`${((nr - 1) / anzahl) * 100}%`}></i></div>
    <section class="card">
      <span class="label">{nr}/{anzahl} · {aufgabe.art}</span>
      <p class="frage" class:lang={aufgabe.frage.length > 40}>{aufgabe.frage}</p>
      <div class="optionen" role="group" aria-label="Antworten">
        {#each aufgabe.optionen as o, i (o)}
          <button class="option" class:ok={gewaehlt !== null && i === aufgabe.richtig}
            class:falsch={gewaehlt === i && i !== aufgabe.richtig} disabled={gewaehlt !== null && i !== gewaehlt && i !== aufgabe.richtig}
            onclick={() => waehle(i)}>{o}</button>
        {/each}
      </div>
      {#if gewaehlt !== null}
        <p class="rueck" class:gut={gewaehlt === aufgabe.richtig} aria-live="polite">
          <strong>{gewaehlt === aufgabe.richtig ? 'Richtig!' : 'Leider nicht.'}</strong>
          {#if aufgabe.erklaerung}{aufgabe.erklaerung}{/if}
        </p>
        <button class="primary breit" onclick={weiter}>{nr >= anzahl ? 'Ergebnis' : 'Weiter'}</button>
      {/if}
    </section>
  {:else}
    <section class="card ergebnis">
      <h2>{richtig === anzahl ? 'Alles richtig – 73!' : richtig >= anzahl * 0.7 ? 'Gut gemacht!' : 'Weiter üben!'}</h2>
      <p class="gross"><strong>{richtig}</strong> von {anzahl}</p>
      <p class="hint">+{richtig * XP.richtig} Erfahrungspunkte{#if richtig > bisher && bisher > 0} · neuer Bestwert (bisher {bisher}){/if}</p>
      <div class="zwei">
        <button onclick={ende}>Zurück</button>
        <button class="primary" onclick={() => { fertig = false; nr = 1; richtig = 0; gewaehlt = null; aufgabe = generator(Math.random); }}>Noch einmal</button>
      </div>
    </section>
  {/if}
</div>

<style>
  .kopf { display: flex; justify-content: space-between; align-items: center; }
  .zurueck { min-height: 40px; }
  .balken { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; }
  .balken i { display: block; height: 100%; background: var(--accent-line); transition: width 0.2s; }
  .frage { font-size: 1.6rem; font-weight: 700; margin: 0.4rem 0 1rem; overflow-wrap: anywhere; }
  .frage.lang { font-size: 1.05rem; }
  .optionen { display: grid; gap: 0.5rem; }
  .option { min-height: 52px; text-align: left; line-height: 1.3; padding: 0.6em 0.9em; }
  .option:disabled { opacity: 0.45; }
  .option.ok { border-color: var(--ok); color: var(--ok); font-weight: 700; opacity: 1; }
  .option.falsch { border-color: var(--bad); color: var(--bad); opacity: 1; }
  .rueck { margin: 0.9rem 0 0.7rem; }
  .rueck strong { color: var(--bad); }
  .rueck.gut strong { color: var(--ok); }
  .breit { width: 100%; min-height: 52px; }
  .gross { font-size: 1.3rem; margin: 0.2rem 0; }
  .gross strong { font-size: 2.4rem; color: var(--accent); }
  .zwei { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.8rem; }
  .zwei button { min-height: 48px; }
</style>
