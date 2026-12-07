<script lang="ts">
  // Eine digitale QSL-Karte für ein abgeschlossenes Thema. Schrift nie kleiner als 14 px (viewBox 300 breit).
  import type { QslSerie } from '../spiel';
  let { serie, datum }: { serie: QslSerie; datum?: string } = $props();
  const d = $derived(datum ? datum.split('-').reverse().join('.') : '');
</script>

<figure class="qsl">
  <svg viewBox="0 0 300 176" role="img" aria-label={`QSL-Karte ${serie.titel}${d ? `, erhalten am ${d}` : ''}`}>
    <rect class="rahmen" x="1.5" y="1.5" width="297" height="173" rx="10" />
    <rect class="streifen" x="1.5" y="1.5" width="10" height="173" rx="4" />
    <path class="welle" d="M232 30a22 22 0 0 1 0 30M244 22a34 34 0 0 1 0 46M256 14a46 46 0 0 1 0 62" />
    <circle class="punkt" cx="224" cy="45" r="5" />
    <text x="26" y="44" class="qsl-text">QSL</text>
    <text x="26" y="66" class="klein">AFU-TRAINER · {serie.kuerzel}</text>
    <text x="26" y="100" class="klein">Bestätigt: Thema sitzt sicher</text>
    <text x="26" y="124" class="titel">{serie.titel}</text>
    <line class="linie" x1="26" y1="142" x2="282" y2="142" />
    <text x="26" y="163" class="klein">{d}</text>
    <text x="282" y="163" class="gruss" text-anchor="end">73!</text>
  </svg>
</figure>

<style>
  .qsl { margin: 0.6rem 0; }
  svg { display: block; width: 100%; min-width: 280px; max-width: 420px; height: auto; font-family: var(--mono); }
  .rahmen { fill: var(--accent-soft); stroke: var(--accent-line); stroke-width: 2; }
  .streifen { fill: var(--accent-line); }
  .welle { fill: none; stroke: var(--accent-line); stroke-width: 3; stroke-linecap: round; }
  .punkt { fill: var(--accent); }
  .linie { stroke: var(--note-border); stroke-width: 1; }
  text { fill: var(--text); font-size: 15px; }
  .qsl-text { font-size: 30px; font-weight: 800; fill: var(--accent); letter-spacing: 3px; }
  .klein { font-size: 14px; fill: var(--muted); }
  .titel { font-size: 18px; font-weight: 700; }
  .gruss { font-size: 18px; font-weight: 700; fill: var(--accent); }
</style>
