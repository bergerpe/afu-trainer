<script lang="ts">
  import Platzhalter from './Platzhalter.svelte';
  import SMeter from './SMeter.svelte';
  import { GEGENSTAENDE, gegenstaendeFuer } from '../katalog';
  import { settings } from '../settings.svelte';
</script>

<Platzhalter titel="Fortschritt" schritt="M2 und M4">
  <p>Dein Lernstand je Prüfungsgegenstand – S9+ heißt prüfungsreif.</p>
  {#each gegenstaendeFuer(settings.ziel) as g (g)}
    <SMeter titel={GEGENSTAENDE[g]} wert={0} />
  {/each}
  <p class="hint">Später: QSL-Karten für abgeschlossene Themen, Tagesserie und Erfahrungspunkte.</p>
</Platzhalter>
