<script lang="ts">
  import Platzhalter from './Platzhalter.svelte';
  import KatalogListe from './KatalogListe.svelte';
  import { GEGENSTAENDE, gegenstaendeFuer, teileFuer, TEILE, ZIELE } from '../katalog';
  import { settings } from '../settings.svelte';
</script>

<Platzhalter titel="Lernen" schritt="M2">
  <p>Dein Ziel: <strong>{ZIELE[settings.ziel].titel}</strong>. Geprüft werden:</p>
  <ul>
    {#each gegenstaendeFuer(settings.ziel) as g (g)}
      <li>{GEGENSTAENDE[g]}
        <span class="hint">– {teileFuer(settings.ziel).filter((t) => TEILE[t].gegenstand === g).map((t) => `${TEILE[t].fragen} Fragen`).join(', ')}</span></li>
    {/each}
  </ul>
  <p>Hier kommen die Lernkarten: Frage lesen, Antwort laut formulieren, aufdecken, selbst einstufen.</p>
</Platzhalter>

<div class="abstand"><KatalogListe /></div>

<style>
  .abstand { margin-top: 1rem; }
  ul { margin: 0; padding-left: 1.2rem; }
</style>
