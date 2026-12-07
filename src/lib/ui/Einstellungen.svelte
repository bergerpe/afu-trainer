<script lang="ts">
  import ZielWahl from './ZielWahl.svelte';
  import { settings, type Theme } from '../settings.svelte';
  import { clearAll } from '../storage';

  const themes: { id: Theme; titel: string }[] = [
    { id: 'light', titel: 'Hell' },
    { id: 'dark', titel: 'Dunkel' },
    { id: 'system', titel: 'Wie das System' },
  ];

  function allesLoeschen() {
    if (!confirm('Wirklich den gesamten Lernfortschritt und alle Einstellungen auf diesem Gerät löschen?')) return;
    clearAll();
    location.reload();
  }
</script>

<div class="stack">
  <section class="card"><ZielWahl /></section>

  <section class="card">
    <fieldset>
      <legend class="label">Darstellung</legend>
      <div class="seg" role="radiogroup">
        {#each themes as t (t.id)}
          <label class:aktiv={settings.theme === t.id}>
            <input type="radio" name="theme" value={t.id} bind:group={settings.theme} />{t.titel}
          </label>
        {/each}
      </div>
    </fieldset>
  </section>

  <section class="card">
    <h2>Deine Daten</h2>
    <p>Lernfortschritt und Einstellungen liegen <strong>nur im Browser dieses Geräts</strong>. Es gibt kein Konto und
      keinen Server, der etwas speichert; es werden keine Cookies und keine Statistikdienste verwendet.</p>
    <p class="hint">Sichern und auf ein anderes Gerät übertragen: kommt in Arbeitsschritt M2.</p>
    <button onclick={allesLoeschen}>Alles auf diesem Gerät löschen</button>
  </section>

  <section class="card">
    <h2>Über den Trainer</h2>
    <p>Grundlage ist der <a href="https://www.fb.gv.at/Pruefungen/fragenkataloge.html" rel="noopener">Fragenkatalog
      Amateurfunk</a> des Fernmeldebüros. Antworten und Erklärungen sind eigene Texte, die Prüfer formulieren ihre
      Fragen frei.</p>
    <p class="hint">AFU-Trainer {__APP_VERSION__} · © 2026 Peter Berger, OE2PDR ·
      <a href="https://oe2pdr.org" rel="noopener">oe2pdr.org</a></p>
  </section>
</div>

<style>
  fieldset { border: 0; padding: 0; margin: 0; }
  legend { margin-bottom: 0.6rem; }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
  .seg label { display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 0.5rem; text-align: center; cursor: pointer; font-size: 0.9em; }
  .seg label + label { border-left: 1px solid var(--border); }
  .seg label.aktiv { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
  .seg input { position: absolute; opacity: 0; pointer-events: none; }
  .seg label:has(input:focus-visible) { outline: 2px solid var(--accent-line); outline-offset: -2px; }
</style>
