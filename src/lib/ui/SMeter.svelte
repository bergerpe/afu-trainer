<script lang="ts">
  // Lernstand als S-Meter: 0 … 1 wird auf S1 … S9 abgebildet (je Segment eine S-Stufe), 1 (prüfungsreif) ist „S9+“.
  let { wert, titel, info = '' }: { wert: number; titel: string; info?: string } = $props();
  const segmente = 10;
  const v = $derived(Math.max(0, Math.min(1, wert)));
  // Jeder Fortschritt zeigt mindestens S1 – passend zum ersten leuchtenden Segment
  const s = $derived(v >= 1 ? 'S9+' : v > 0 ? `S${Math.min(9, Math.max(1, Math.floor(v * segmente)))}` : 'S0');
</script>

<div class="smeter" role="meter" aria-label={titel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} aria-valuetext={s}>
  <div class="kopf"><span>{titel}</span><strong>{s}</strong></div>
  <div class="balken">
    {#each { length: segmente } as _, i (i)}
      <i class:an={v * segmente > i} class:plus={i === segmente - 1}></i>
    {/each}
  </div>
  <div class="skala label"><span>1</span><span>3</span><span>5</span><span>7</span><span>9</span><span>+</span></div>
  {#if info}<span class="info">{info}</span>{/if}
</div>

<style>
  .smeter { display: grid; gap: 0.3rem; }
  .kopf { display: flex; justify-content: space-between; }
  .kopf strong { color: var(--accent); }
  .balken { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3px; }
  .balken i { height: 12px; border-radius: 2px; background: var(--border); }
  .balken i.an { background: var(--accent-line); }
  .balken i.plus.an { background: var(--accent); }
  .skala { display: flex; justify-content: space-between; font-size: 0.65rem; }
  .info { font-size: 0.78rem; color: var(--muted); }
</style>
