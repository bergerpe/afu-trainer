<script lang="ts">
  // Auswahl des Prüfungsziels: Klasse 4 (Standard), Klasse 3 oder Aufstockung 3 → 4
  import { fragenAnzahl, ZIELE, type Ziel } from '../katalog';
  import { settings } from '../settings.svelte';

  const reihenfolge: Ziel[] = ['4', '3', '3to4'];
</script>

<fieldset>
  <legend class="label">Welche Prüfung legst du ab?</legend>
  {#each reihenfolge as z (z)}
    <label class="choice">
      <input type="radio" name="ziel" value={z} bind:group={settings.ziel} />
      <span>
        <strong>{ZIELE[z].titel}{z === '4' ? ' · empfohlen' : ''}</strong>
        {ZIELE[z].text} <span class="n">{fragenAnzahl(z)} Katalogfragen</span>
      </span>
    </label>
  {/each}
</fieldset>

<style>
  fieldset { border: 0; padding: 0; margin: 0; }
  legend { margin-bottom: 0.6rem; }
  .n { white-space: nowrap; }
</style>
